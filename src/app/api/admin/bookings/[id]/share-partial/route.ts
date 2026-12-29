import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
import { maskPhone } from "@/lib/adminRole";
import { getAdminSessionFromRequest } from "@/lib/server/adminSession";
import {
  formatCustomerName,
  formatScheduleDateText,
  formatScheduleTimeText,
  maskDriverName,
  maskRcNumber,
  signPartialPdfToken,
} from "@/lib/partialPdf";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function normalizeWhatsAppDestination(phone?: string | null): string | null {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (digits.length < 10) return null;
  if (digits.length === 10) return `+91${digits}`;
  if (digits.startsWith("91") && digits.length === 12) return `+${digits}`;
  return `+${digits}`;
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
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
      { error: "AISENSY_API_KEY is not configured in environment variables." },
      { status: 500 }
    );
  }

  try {
    const { id } = await context.params;
    if (!UUID_REGEX.test(id)) {
      return NextResponse.json({ error: "Invalid booking ID." }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const supabase = getSupabaseAdmin();

    const [bookingRes, assignmentRes] = await Promise.all([
      supabase.from("bookings").select("*").eq("id", id).single(),
      supabase
        .from("booking_assignments")
        .select(
          "id, vehicles(registration_number, category), drivers(full_name, phone)"
        )
        .eq("booking_id", id)
        .eq("is_current", true)
        .maybeSingle(),
    ]);

    if (bookingRes.error || !bookingRes.data) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    const booking = bookingRes.data;
    const destination = normalizeWhatsAppDestination(booking.phone);
    if (!destination) {
      return NextResponse.json(
        { error: "Customer phone number is missing or invalid for WhatsApp." },
        { status: 400 }
      );
    }

    const assignedVehicle = (assignmentRes.data as any)?.vehicles;
    const assignedDriver = (assignmentRes.data as any)?.drivers;

    const rawRc =
      String(body.rc_number ?? "").trim() ||
      String(assignedVehicle?.registration_number ?? "").trim();
    const rawDriverName =
      String(body.driver_name ?? "").trim() ||
      String(assignedDriver?.full_name ?? "").trim();
    const rawDriverPhoneInput = String(body.driver_phone ?? "").trim();
    const rawDriverPhone =
      (rawDriverPhoneInput && !rawDriverPhoneInput.includes("*")
        ? rawDriverPhoneInput
        : "") || String(assignedDriver?.phone ?? "").trim();

    const vehicleType =
      String(body.vehicle_category ?? "").trim() ||
      String(assignedVehicle?.category ?? "").trim() ||
      String(booking.vehicle_category ?? "").trim() ||
      "Cab";

    const maskedRc = maskRcNumber(rawRc);
    const maskedDrvName = maskDriverName(rawDriverName);
    const maskedDrvPhone = rawDriverPhone
      ? maskPhone(rawDriverPhone)
      : "Protected until 10% advance";

    const totalFare = Math.round(
      Number(body.estimated_fare ?? booking.estimated_fare ?? 0) || 0
    );
    if (totalFare <= 0) {
      return NextResponse.json(
        { error: "Please set a valid Total Fare before sharing partial details." },
        { status: 400 }
      );
    }
    const advance10 = Math.round(totalFare * 0.1);
    const balance90 = Math.max(0, totalFare - advance10);

    const refCode =
      booking.reference_code || `CJ-${String(booking.id).slice(0, 6).toUpperCase()}`;
    const customerName = formatCustomerName(booking.customer_name);
    const routeText = `${booking.pickup_location || "Pickup"} to ${booking.drop_location || "Drop"} |`;
    const scheduleText = `${formatScheduleDateText(booking.travel_date)} at ${formatScheduleTimeText(booking.travel_time)} |`;
    const cabSummary = `${vehicleType} (${maskedRc}) |`;
    const driverSummary = `${maskedDrvName} (${maskedDrvPhone})`;

    const siteOrigin =
      process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
      req.nextUrl.origin;
    const pdfToken = signPartialPdfToken(id);
    const pdfUrl = `${siteOrigin}/api/bookings/${id}/partial-pdf?token=${pdfToken}`;
    const pdfFilename = `Cabjatra-${refCode}-Partial.pdf`;

    const pdfCampaignName = process.env.AISENSY_PARTIAL_PDF_CAMPAIGN_NAME?.trim();
    const campaignName =
      pdfCampaignName ||
      process.env.AISENSY_PARTIAL_CAMPAIGN_NAME?.trim() ||
      "cab_partial_details";

    const aisensyPayload: Record<string, any> = {
      apiKey,
      campaignName,
      destination,
      userName: customerName,
      templateParams: [
        customerName,
        refCode,
        routeText,
        scheduleText,
        cabSummary,
        driverSummary,
        `${totalFare.toLocaleString("en-IN")} |`,
        `${advance10.toLocaleString("en-IN")} |`,
        balance90.toLocaleString("en-IN"),
      ],
    };

    if (pdfCampaignName) {
      aisensyPayload.media = {
        url: pdfUrl,
        filename: pdfFilename,
      };
    }

    const aiRes = await fetch("https://backend.aisensy.com/campaign/t1/api/v2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aisensyPayload),
    });

    const aiText = await aiRes.text();
    let aiJson: any = null;
    try {
      aiJson = aiText ? JSON.parse(aiText) : null;
    } catch {
      aiJson = { raw: aiText };
    }

    if (!aiRes.ok) {
      const errMsg =
        aiJson?.message ||
        aiJson?.error ||
        `AiSensy API returned ${aiRes.status}`;
      return NextResponse.json({ error: errMsg, details: aiJson }, { status: 502 });
    }

    const keepCurrentStatus =
      booking.booking_status === "BOOKING_CONFIRMED" ||
      booking.booking_status === "TRIP_COMPLETED";
    const nextStatus = keepCurrentStatus
      ? booking.booking_status
      : "DETAILS_PARTIALLY_SHARED";

    if (!keepCurrentStatus && booking.booking_status !== "DETAILS_PARTIALLY_SHARED") {
      const { error: updateErr } = await supabase
        .from("bookings")
        .update({
          booking_status: "DETAILS_PARTIALLY_SHARED",
          last_activity_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (updateErr) {
        if (String(updateErr.message).includes("bookings_booking_status_check")) {
          return NextResponse.json(
            {
              error:
                "Run the 7-step booking_status constraint SQL in Supabase SQL Editor to enable P. Data Shared.",
            },
            { status: 400 }
          );
        }
        throw updateErr;
      }
    }

    await supabase.from("booking_events").insert({
      booking_id: id,
      previous_status: booking.booking_status,
      new_status: nextStatus,
      action: `Partial cab & driver details sent to customer on WhatsApp (${cabSummary} · ${driverSummary} · 10% Advance: ₹${advance10.toLocaleString("en-IN")})`,
      actor_role: "admin",
      metadata: {
        role: session.role,
        channel: "aisensy",
        campaign_name: campaignName,
        pdf_attached: Boolean(pdfCampaignName),
        masked_rc: maskedRc,
        masked_driver_phone: maskedDrvPhone,
        advance_10: advance10,
      },
    });

    return NextResponse.json({
      success: true,
      booking_status: nextStatus,
      campaign_name: campaignName,
      pdf_url: pdfUrl,
      aisensy: aiJson,
    });
  } catch (err: any) {
    console.error("[admin/bookings/[id]/share-partial POST]", err);
    return NextResponse.json(
      { error: err?.message ?? "Failed to send partial details on WhatsApp." },
      { status: 500 }
    );
  }
}
