import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
import { computeExpectedFare } from "@/lib/fare";

function cleanAttr(raw: unknown): string {
  const s = String(raw ?? "").trim();
  if (!s || /^\$[a-zA-Z0-9_]+$/.test(s)) return "";
  return s;
}

function mapTripType(raw: unknown): "airport" | "local" | "outstation" | "hourly" {
  const val = String(raw ?? "").toLowerCase();
  if (val.includes("airport") || val.includes("railway") || val.includes("transfer")) {
    return "airport";
  }
  if (val.includes("hourly")) return "hourly";
  if (val.includes("local")) return "local";
  return "outstation";
}

function mapVehicleCategory(raw: unknown): string {
  const val = String(raw ?? "").toLowerCase();
  if (val.includes("hatch")) return "Hatchback";
  if (val.includes("innova") || val.includes("suv") || val.includes("large")) {
    return "Innova Crysta / SUV";
  }
  if (val.includes("tempo") || val.includes("urbania") || val.includes("mini")) {
    return "Tempo Traveller / Urbania";
  }
  return "Prime Sedan";
}

function parseFlexibleDate(raw: unknown): string | null {
  const s = String(raw ?? "").trim();
  if (!s) return null;

  // YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  // DD/MM/YYYY or DD-MM-YYYY
  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
  if (dmy) {
    const day = dmy[1].padStart(2, "0");
    const month = dmy[2].padStart(2, "0");
    const year = dmy[3].length === 2 ? `20${dmy[3]}` : dmy[3];
    const iso = `${year}-${month}-${day}`;
    return Number.isNaN(new Date(`${iso}T00:00:00`).getTime()) ? null : iso;
  }

  // Natural date like "25 Dec 2026" or "25 Dec"
  const withYear = /\b20\d{2}\b/.test(s) ? s : `${s} ${new Date().getFullYear()}`;
  const parsed = new Date(withYear);
  if (!Number.isNaN(parsed.getTime())) {
    const yyyy = parsed.getFullYear();
    const mm = String(parsed.getMonth() + 1).padStart(2, "0");
    const dd = String(parsed.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }
  return null;
}

function parseFlexibleTime(raw: unknown): string | null {
  const s = String(raw ?? "").trim();
  if (!s) return null;

  // 12-hour e.g. "09:00 AM", "9:30 pm", "9 am"
  const m12 = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (m12) {
    let h = parseInt(m12[1], 10);
    const mins = m12[2] ?? "00";
    const mer = m12[3].toLowerCase();
    if (mer === "pm" && h < 12) h += 12;
    if (mer === "am" && h === 12) h = 0;
    return `${String(h).padStart(2, "0")}:${mins}:00`;
  }

  // 24-hour e.g. "14:30" or "09:00:00"
  const m24 = s.match(/^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/);
  if (m24) {
    return `${m24[1].padStart(2, "0")}:${m24[2]}:00`;
  }
  return null;
}

function parseCombinedCustomerDetails(
  combinedRaw: unknown,
  fallbackName: unknown,
  fallbackPhone: unknown
) {
  let text = String(combinedRaw ?? "").trim();

  // Extract email if present, and strip any partial @email token (e.g. "dev@gmail")
  const emailMatch = text.match(/[^\s,;]+@[^\s,;]+\.[^\s,;]+/);
  const email = emailMatch ? emailMatch[0] : null;
  if (email) text = text.replace(email, " ");
  text = text.replace(/[^\s,;]*@[^\s,;]*/g, " ");

  // Extract 10–12 digit Indian mobile number if typed inside text
  const phoneMatch = text.match(/(?:\+?91[\s\-]?)?([6-9]\d{4}[\s\-]?\d{5})/);
  const extractedDigits = phoneMatch
    ? phoneMatch[1].replace(/\D/g, "")
    : String(fallbackPhone ?? "").replace(/\D/g, "");
  if (phoneMatch) text = text.replace(phoneMatch[0], " ");

  const cleanedName = text
    .replace(/[,;|\/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const customerName =
    cleanedName || String(fallbackName ?? "").trim() || "WhatsApp Traveller";
  const phone =
    extractedDigits.length >= 10
      ? `+91${extractedDigits.slice(-10)}`
      : String(fallbackPhone ?? "").trim() || "+910000000000";

  return { customerName, phone, email };
}

function parseCombinedSchedule(raw: string): {
  date: string | null;
  time: string | null;
  passengers: number | null;
} {
  let text = raw.trim();
  if (!text) return { date: null, time: null, passengers: null };

  // 1. Extract time (12h like "9:00 AM" / "9 am", or 24h like "14:30")
  let time: string | null = null;
  const timeMatch =
    text.match(/\b(\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i) ??
    text.match(/\b([01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?\b/);
  if (timeMatch) {
    time = parseFlexibleTime(timeMatch[0]);
    text = text.replace(timeMatch[0], " ");
  }

  // 2. Extract explicit passenger count ("4 pax", "4 passengers", etc.)
  let passengers: number | null = null;
  const paxExplicit = text.match(/\b(\d{1,2})\s*(?:pax|passengers?|people|persons?|seats?)\b/i);
  if (paxExplicit) {
    passengers = parseInt(paxExplicit[1], 10);
    text = text.replace(paxExplicit[0], " ");
  }

  // 3. Extract date (ISO, DD/MM/YYYY, or natural date)
  let date: string | null = null;
  const dateNumeric = text.match(/\b(?:\d{4}-\d{2}-\d{2}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/);
  if (dateNumeric) {
    date = parseFlexibleDate(dateNumeric[0]);
    text = text.replace(dateNumeric[0], " ");
  } else {
    const naturalDate = text.match(
      /\b(?:\d{1,2}\s+[a-zA-Z]{3,9}(?:\s+\d{2,4})?|[a-zA-Z]{3,9}\s+\d{1,2}(?:,?\s+\d{2,4})?)\b/
    );
    if (naturalDate) {
      date = parseFlexibleDate(naturalDate[0]);
      text = text.replace(naturalDate[0], " ");
    } else {
      date = parseFlexibleDate(text);
    }
  }

  // 4. Fallback: trailing/remaining standalone number (1-25) as passengers
  if (passengers === null) {
    const paxFallback = text.match(/\b([1-9]|1\d|2[0-5])\b/);
    if (paxFallback) {
      passengers = parseInt(paxFallback[1], 10);
    }
  }

  return { date, time, passengers };
}

export async function POST(req: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured on the server." },
      { status: 503 }
    );
  }

  // Constant-time webhook secret check if configured in .env.local / Vercel
  const expectedSecret = process.env.AISENSY_WEBHOOK_SECRET;
  if (expectedSecret) {
    const provided =
      req.headers.get("x-webhook-secret") ??
      req.nextUrl.searchParams.get("secret") ??
      "";
    const expectedBuf = Buffer.from(expectedSecret);
    const providedBuf = Buffer.from(provided);
    if (
      expectedBuf.length !== providedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, providedBuf)
    ) {
      return NextResponse.json({ error: "Unauthorized webhook." }, { status: 401 });
    }
  }

  try {
    const body = await req.json();

    const { customerName, phone, email } = parseCombinedCustomerDetails(
      cleanAttr(body.customerDetails ?? body.customerName ?? body.customer_name),
      cleanAttr(body.firstName ?? body.whatsapp_name),
      cleanAttr(body.phone ?? body.mobile ?? body.whatsapp_phone)
    );

    const pickupCity = cleanAttr(body.pickupCity ?? body.pickup_city);
    const pickupPoint = cleanAttr(body.pickupPoint ?? body.pickup_point);
    const cleanPoint = pickupPoint && pickupPoint.toLowerCase() !== "skip" ? pickupPoint : "";
    const pickupLocation = pickupCity || cleanPoint || "Bhubaneswar (WhatsApp)";

    const dropLocation =
      cleanAttr(body.destination ?? body.drop_location) ||
      "To confirm on call";

    const rawDate = cleanAttr(body.pickupDate ?? body.pickup_date);
    const rawTime = cleanAttr(body.pickupTime ?? body.pickup_time);
    const combinedSchedule = parseCombinedSchedule(rawDate);
    const travelDate = combinedSchedule.date ?? parseFlexibleDate(rawDate);
    const travelTime = parseFlexibleTime(rawTime) ?? combinedSchedule.time;

    const rawPax = cleanAttr(body.passengers);
    const passengersNum = rawPax
      ? parseInt(rawPax.replace(/\D/g, ""), 10)
      : combinedSchedule.passengers ?? 2;
    const passengers = !Number.isNaN(passengersNum) && passengersNum > 0 ? passengersNum : 2;

    const tripType = mapTripType(body.tripType ?? body.trip_type);
    const vehicleCategory = mapVehicleCategory(
      body.vehicleCategory ?? body.vehicle_category
    );

    const estimatedFare = computeExpectedFare({
      tripType,
      vehicleCategory,
      pickup: pickupLocation,
      drop: dropLocation,
    });

    const extraNotes: string[] = ["Booked via AiSensy WhatsApp Flow"];
    if (rawDate && !travelDate) extraNotes.push(`Requested Date: ${rawDate}`);
    if (rawTime && !travelTime) extraNotes.push(`Requested Time: ${rawTime}`);
    if (pickupPoint) extraNotes.push(`Pickup Point: ${pickupPoint}`);

    const supabase = getSupabaseAdmin();
    const { data: existingRefs } = await supabase
      .from("bookings")
      .select("reference_code")
      .not("reference_code", "is", null);

    let maxNum = 1000;
    for (const row of existingRefs ?? []) {
      const m = String(row.reference_code ?? "").match(/^CJ-(\d+)$/i);
      if (m) {
        const n = parseInt(m[1], 10);
        if (!Number.isNaN(n) && n < 9000 && n > maxNum) {
          maxNum = n;
        }
      }
    }

    const referenceCode = `CJ-${maxNum + 1}`;
    const nowIso = new Date().toISOString();

    const { data: booking, error } = await supabase
      .from("bookings")
      .insert({
        draft_id: crypto.randomUUID(),
        reference_code: referenceCode,
        customer_name: customerName,
        phone,
        email,
        pickup_location: pickupLocation,
        drop_location: dropLocation,
        travel_date: travelDate,
        travel_time: travelTime,
        trip_type: tripType,
        vehicle_category: vehicleCategory,
        passengers,
        notes: extraNotes.join(" · "),
        estimated_fare: estimatedFare,
        booking_status: "BOOKING_RECEIVED",
        form_status: "SUBMITTED",
        partner_status: "NOT_ASSIGNED",
        cab_status: "NOT_ALLOCATED",
        is_submitted: true,
        is_abandoned: false,
        follow_up_status: "CONVERTED",
        source_page: "whatsapp_aisensy",
        submitted_at: nowIso,
        last_activity_at: nowIso,
      })
      .select("id, reference_code, booking_status")
      .single();

    if (error) throw error;

    await supabase.from("booking_events").insert({
      booking_id: booking.id,
      previous_status: null,
      new_status: "BOOKING_RECEIVED",
      action: `Booking received from WhatsApp (${referenceCode})`,
      actor_role: "customer",
    });

    return NextResponse.json(
      {
        success: true,
        reference_code: booking.reference_code,
        booking_id: booking.id,
      },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "Failed to create WhatsApp booking." },
      { status: 500 }
    );
  }
}
