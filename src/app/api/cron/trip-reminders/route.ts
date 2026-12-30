import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
import { maskPhone } from "@/lib/adminRole";
import {
  formatCustomerName,
  formatScheduleDateText,
  formatScheduleTimeText,
  maskDriverName,
  maskRcNumber,
} from "@/lib/partialPdf";

function normalizeWhatsAppDestination(phone?: string | null): string | null {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (digits.length < 10) return null;
  if (digits.length === 10) return `+91${digits}`;
  if (digits.startsWith("91") && digits.length === 12) return `+${digits}`;
  return `+${digits}`;
}

function getPickupTimestampMs(travelDate?: string | null, travelTime?: string | null): number | null {
  if (!travelDate || !travelTime) return null;
  const hhmm = travelTime.slice(0, 5);
  if (!/^\d{2}:\d{2}$/.test(hhmm)) return null;
  // Bookings are scheduled in IST (+05:30)
  const d = new Date(`${travelDate}T${hhmm}:00+05:30`);
  const ms = d.getTime();
  return Number.isNaN(ms) ? null : ms;
}

function isAuthorizedCron(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const authHeader = req.headers.get("authorization") || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const querySecret = req.nextUrl.searchParams.get("secret")?.trim() || "";
  return bearer === secret || querySecret === secret;
}

async function handleTripReminders(req: NextRequest) {
  if (!isAuthorizedCron(req)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase credentials are not configured." },
      { status: 503 }
    );
  }

  const apiKey = process.env.AISENSY_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "AISENSY_API_KEY is not configured." },
      { status: 500 }
    );
  }

  try {
    const supabase = getSupabaseAdmin();
    const nowMs = Date.now();
    const threeHoursMs = 3 * 60 * 60 * 1000;

    const { data: bookings, error: bookingsErr } = await supabase
      .from("bookings")
      .select("*")
      .in("booking_status", [
        "CAB_ALLOCATED",
        "DETAILS_PARTIALLY_SHARED",
        "BOOKING_CONFIRMED",
      ])
      .not("travel_date", "is", null)
      .not("travel_time", "is", null)
      .not("phone", "is", null);

    if (bookingsErr) throw bookingsErr;

    const candidates = (bookings ?? []).filter((b: any) => {
      const pickupMs = getPickupTimestampMs(b.travel_date, b.travel_time);
      if (pickupMs === null) return false;
      return pickupMs > nowMs && pickupMs <= nowMs + threeHoursMs;
    });

    if (candidates.length === 0) {
      return NextResponse.json({
        checked: bookings?.length ?? 0,
        due: 0,
        sent: 0,
        skipped: 0,
        errors: [],
      });
    }

    const candidateIds = candidates.map((b: any) => b.id);

    const [eventsRes, assignmentsRes] = await Promise.all([
      supabase
        .from("booking_events")
        .select("booking_id, metadata")
        .in("booking_id", candidateIds),
      supabase
        .from("booking_assignments")
        .select("booking_id, vehicles(registration_number, category), drivers(full_name, phone)")
        .in("booking_id", candidateIds)
        .eq("is_current", true),
    ]);

    const unpaidSentIds = new Set<string>();
    const confirmedSentIds = new Set<string>();
    for (const ev of eventsRes.data ?? []) {
      const meta = (ev as any)?.metadata;
      if (meta && typeof meta === "object" && meta.reminder_type === "3h_before") {
        if (meta.status_at_send === "BOOKING_CONFIRMED") {
          confirmedSentIds.add((ev as any).booking_id);
        } else {
          unpaidSentIds.add((ev as any).booking_id);
        }
      }
    }

    const assignmentByBooking = new Map<string, any>();
    for (const a of assignmentsRes.data ?? []) {
      assignmentByBooking.set((a as any).booking_id, a);
    }

    const unpaidCampaign =
      process.env.AISENSY_REMINDER_UNPAID_CAMPAIGN?.trim() || "trip_reminder_unpaid";
    const confirmedCampaign =
      process.env.AISENSY_REMINDER_CONFIRMED_CAMPAIGN?.trim() || "trip_reminder_confirmed";

    let sent = 0;
    let skipped = 0;
    const errors: { booking_id: string; error: string }[] = [];

    for (const booking of candidates) {
      const isConfirmed = booking.booking_status === "BOOKING_CONFIRMED";
      if (isConfirmed ? confirmedSentIds.has(booking.id) : unpaidSentIds.has(booking.id)) {
        skipped++;
        continue;
      }

      const destination = normalizeWhatsAppDestination(booking.phone);
      if (!destination) {
        skipped++;
        continue;
      }

      const assign = assignmentByBooking.get(booking.id);
      const assignedVehicle = assign?.vehicles;
      const assignedDriver = assign?.drivers;

      const rawRc = String(assignedVehicle?.registration_number ?? "").trim();
      const rawDriverName = String(assignedDriver?.full_name ?? "").trim();
      const rawDriverPhone = String(assignedDriver?.phone ?? "").trim();
      const vehicleType =
        String(assignedVehicle?.category ?? "").trim() ||
        String(booking.vehicle_category ?? "").trim() ||
        "Cab";

      const refCode =
        booking.reference_code || `CJ-${String(booking.id).slice(0, 6).toUpperCase()}`;
      const customerName = formatCustomerName(booking.customer_name);
      const routeText = `${booking.pickup_location || "Pickup"} to ${booking.drop_location || "Drop"}`;
      const scheduleText = `${formatScheduleDateText(booking.travel_date)} at ${formatScheduleTimeText(booking.travel_time)}`;

      const campaignName = isConfirmed ? confirmedCampaign : unpaidCampaign;

      let templateParams: string[];
      if (isConfirmed) {
        const cabSummary = `${vehicleType} (${rawRc || "Assigned"})`;
        const driverSummary = rawDriverPhone
          ? `${rawDriverName || "Assigned Driver"} (${rawDriverPhone})`
          : rawDriverName || "Assigned Driver";
        templateParams = [
          customerName,
          refCode,
          routeText,
          scheduleText,
          cabSummary,
          driverSummary,
        ];
      } else {
        const totalFare = Math.round(Number(booking.estimated_fare ?? 0) || 0);
        const advance10 = Math.round(totalFare * 0.1);
        const cabSummary = `${vehicleType} (${maskRcNumber(rawRc)})`;
        const driverSummary = `${maskDriverName(rawDriverName)} (${
          rawDriverPhone ? maskPhone(rawDriverPhone) : "Protected until 10% advance"
        })`;
        templateParams = [
          customerName,
          refCode,
          routeText,
          scheduleText,
          cabSummary,
          driverSummary,
          advance10.toLocaleString("en-IN"),
        ];
      }

      try {
        const aiRes = await fetch("https://backend.aisensy.com/campaign/t1/api/v2", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            apiKey,
            campaignName,
            destination,
            userName: customerName,
            templateParams,
          }),
        });

        const aiText = await aiRes.text();
        if (!aiRes.ok) {
          errors.push({
            booking_id: booking.id,
            error: `AiSensy ${aiRes.status}: ${aiText.slice(0, 150)}`,
          });
          continue;
        }

        await supabase.from("booking_events").insert({
          booking_id: booking.id,
          previous_status: booking.booking_status,
          new_status: booking.booking_status,
          action: isConfirmed
            ? `3-hour trip reminder sent on WhatsApp (${refCode})`
            : `3-hour advance payment reminder sent on WhatsApp (${refCode})`,
          actor_role: "system",
          metadata: {
            reminder_type: "3h_before",
            channel: "aisensy",
            campaign_name: campaignName,
            status_at_send: booking.booking_status,
          },
        });

        sent++;
      } catch (err: any) {
        errors.push({
          booking_id: booking.id,
          error: err?.message ?? "Failed to call AiSensy",
        });
      }
    }

    return NextResponse.json({
      checked: bookings?.length ?? 0,
      due: candidates.length,
      sent,
      skipped,
      errors,
    });
  } catch (err: any) {
    console.error("[cron/trip-reminders]", err);
    return NextResponse.json(
      { error: err?.message ?? "Failed to process trip reminders." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  return handleTripReminders(req);
}

export async function POST(req: NextRequest) {
  return handleTripReminders(req);
}
