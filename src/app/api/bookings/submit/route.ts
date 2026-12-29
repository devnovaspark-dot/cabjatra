import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";

function mapTripType(raw: unknown): "airport" | "local" | "outstation" | "hourly" {
  const val = String(raw ?? "").toLowerCase();
  if (val === "airport" || val === "transfer") return "airport";
  if (val === "local") return "local";
  if (val === "hourly") return "hourly";
  return "outstation";
}

function mapVehicleCategory(raw: unknown): string {
  const val = String(raw ?? "").toLowerCase();
  if (val.includes("hatch")) return "Hatchback";
  if (val.includes("innova") || val.includes("suv") || val.includes("large")) {
    return "Innova Crysta / SUV";
  }
  if (val.includes("tempo") || val.includes("urbania") || val.includes("minibus")) {
    return "Tempo Traveller / Urbania";
  }
  return "Prime Sedan";
}

export async function POST(req: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const customerName = String(body.customer_name ?? "").trim();
    const phoneDigits = String(body.phone ?? "").replace(/\D/g, "");

    if (customerName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const phone = `+91${phoneDigits.slice(-10)}`;
    const draftId = String(body.draft_id ?? "").trim() || crypto.randomUUID();
    const supabase = getSupabaseAdmin();

    // Idempotent check: if this draft was already submitted, return existing booking
    const { data: existing } = await supabase
      .from("bookings")
      .select("id, reference_code, is_submitted, booking_status")
      .eq("draft_id", draftId)
      .maybeSingle();

    if (existing?.is_submitted && existing.reference_code) {
      return NextResponse.json({ booking: existing, alreadySubmitted: true });
    }

    // Generate or reuse sequential CJ-XXXX reference code
    let referenceCode =
      existing?.reference_code && /^(CJ|CB)-\d+$/i.test(existing.reference_code)
        ? existing.reference_code.toUpperCase()
        : null;
    if (!referenceCode) {
      const { count } = await supabase
        .from("bookings")
        .select("id", { count: "exact", head: true });
      referenceCode = `CJ-${1001 + (count ?? 0)}`;
    }
    const nowIso = new Date().toISOString();

    const payload = {
      draft_id: draftId,
      reference_code: referenceCode,
      customer_name: customerName,
      phone,
      email: String(body.email ?? "").trim() || null,
      pickup_location: String(body.pickup_location ?? "").trim() || "Bhubaneswar",
      drop_location: String(body.drop_location ?? "").trim() || "Puri",
      travel_date: body.travel_date || null,
      travel_time: body.travel_time || null,
      trip_type: mapTripType(body.trip_type),
      vehicle_category: mapVehicleCategory(body.vehicle_category),
      passengers: Number(body.passengers) || 1,
      flight_number: String(body.flight_number ?? "").trim() || null,
      notes: String(body.notes ?? "").trim() || null,
      estimated_fare: Number(body.estimated_fare) || null,
      booking_status: "BOOKING_RECEIVED",
      form_status: "SUBMITTED",
      partner_status: "NOT_ASSIGNED",
      cab_status: "NOT_ALLOCATED",
      is_submitted: true,
      is_abandoned: false,
      follow_up_status: "CONVERTED",
      source_page: "/book-cab",
      submitted_at: nowIso,
      last_activity_at: nowIso,
    };

    const { data: booking, error } = await supabase
      .from("bookings")
      .upsert(payload, { onConflict: "draft_id" })
      .select("*")
      .single();

    if (error) throw error;

    const totalPax = Number(body.passengers) || 1;
    const adultsCount = body.adults !== undefined ? Number(body.adults) : totalPax;
    const childrenCount = body.children !== undefined ? Number(body.children) : 0;
    const luggageCount = body.luggage !== undefined ? Number(body.luggage) : 0;
    const exactPickupAddress = String(body.exact_pickup_address ?? "").trim();
    const exactDropAddress = String(body.exact_drop_address ?? "").trim();

    await supabase.from("booking_events").insert({
      booking_id: booking.id,
      previous_status: existing ? existing.booking_status : "INCOMPLETE_BOOKING",
      new_status: "BOOKING_RECEIVED",
      action: existing
        ? "Incomplete booking submitted by customer"
        : "Booking submitted by customer",
      actor_role: "customer",
      metadata: {
        adults: adultsCount,
        children: childrenCount,
        luggage: luggageCount,
        ...(exactPickupAddress ? { exact_pickup_address: exactPickupAddress } : {}),
        ...(exactDropAddress ? { exact_drop_address: exactDropAddress } : {}),
      },
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "Failed to submit booking." },
      { status: 500 }
    );
  }
}
