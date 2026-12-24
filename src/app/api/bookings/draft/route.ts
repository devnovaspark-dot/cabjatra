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
    return NextResponse.json({ saved: false, reason: "not_configured" }, { status: 200 });
  }

  try {
    const body = await req.json();
    const draftId = String(body.draft_id ?? "").trim();

    if (!draftId || draftId.length < 10) {
      return NextResponse.json({ saved: false, error: "Invalid draft_id" }, { status: 400 });
    }

    const customerName = String(body.customer_name ?? "").trim() || null;
    const phoneDigits = String(body.phone ?? "").replace(/\D/g, "");
    const phone =
      phoneDigits.length >= 10 ? `+91${phoneDigits.slice(-10)}` : null;
    const pickupLocation = String(body.pickup_location ?? "").trim() || null;
    const dropLocation = String(body.drop_location ?? "").trim() || null;

    // Skip completely empty drafts
    if (!customerName && !phone && !pickupLocation && !dropLocation) {
      return NextResponse.json({ saved: false, reason: "empty" }, { status: 200 });
    }

    const supabase = getSupabaseAdmin();

    // Never overwrite a booking that was already submitted
    const { data: existing } = await supabase
      .from("bookings")
      .select("id, reference_code, is_submitted, booking_status")
      .eq("draft_id", draftId)
      .maybeSingle();

    if (existing?.is_submitted) {
      return NextResponse.json({ saved: false, reason: "already_submitted" }, { status: 200 });
    }

    let referenceCode = existing?.reference_code ?? null;
    if (!referenceCode) {
      const { count } = await supabase
        .from("bookings")
        .select("id", { count: "exact", head: true });
      referenceCode = `CJ-${1001 + (count ?? 0)}`;
    }

    const payload = {
      draft_id: draftId,
      reference_code: referenceCode,
      customer_name: customerName,
      phone,
      email: String(body.email ?? "").trim() || null,
      pickup_location: pickupLocation,
      drop_location: dropLocation,
      travel_date: body.travel_date || null,
      travel_time: body.travel_time || null,
      trip_type: mapTripType(body.trip_type),
      vehicle_category: mapVehicleCategory(body.vehicle_category),
      passengers: Number(body.passengers) || null,
      flight_number: String(body.flight_number ?? "").trim() || null,
      notes: String(body.notes ?? "").trim() || null,
      estimated_fare: Number(body.estimated_fare) || null,
      booking_status: "INCOMPLETE_BOOKING",
      form_status: phone || customerName ? "INCOMPLETE" : "STARTED",
      is_submitted: false,
      source_page: "/book-cab",
      last_activity_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("bookings")
      .upsert(payload, { onConflict: "draft_id" })
      .select("id, draft_id, booking_status")
      .single();

    if (error) throw error;

    return NextResponse.json({ saved: true, booking: data });
  } catch (err: any) {
    return NextResponse.json(
      { saved: false, error: err?.message ?? "Failed to save draft" },
      { status: 500 }
    );
  }
}
