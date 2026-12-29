import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
import { maskPhone } from "@/lib/adminRole";
import { getAdminSessionFromRequest } from "@/lib/server/adminSession";
import {
  buildPartialBookingPdf,
  formatCustomerName,
  formatScheduleDateText,
  formatScheduleTimeText,
  maskDriverName,
  maskRcNumber,
  verifyPartialPdfToken,
} from "@/lib/partialPdf";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase credentials are not configured." },
      { status: 503 }
    );
  }

  try {
    const { id } = await context.params;
    if (!UUID_REGEX.test(id)) {
      return NextResponse.json({ error: "Invalid booking ID." }, { status: 400 });
    }

    const token = req.nextUrl.searchParams.get("token");
    const session = getAdminSessionFromRequest(req);
    if (!session && !verifyPartialPdfToken(id, token)) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const supabase = getSupabaseAdmin();
    const [bookingRes, assignmentRes, eventsRes] = await Promise.all([
      supabase.from("bookings").select("*").eq("id", id).single(),
      supabase
        .from("booking_assignments")
        .select(
          "id, vehicles(registration_number, category), drivers(full_name, phone)"
        )
        .eq("booking_id", id)
        .eq("is_current", true)
        .maybeSingle(),
      supabase
        .from("booking_events")
        .select("metadata, created_at")
        .eq("booking_id", id)
        .order("created_at", { ascending: false }),
    ]);

    if (bookingRes.error || !bookingRes.data) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    const booking = bookingRes.data;
    const assignedVehicle = (assignmentRes.data as any)?.vehicles;
    const assignedDriver = (assignmentRes.data as any)?.drivers;

    let exactPickup = "";
    let exactDrop = "";
    for (const ev of eventsRes.data ?? []) {
      const meta = (ev as any)?.metadata;
      if (meta && typeof meta === "object") {
        if (!exactPickup && typeof meta.exact_pickup_address === "string") {
          exactPickup = meta.exact_pickup_address.trim();
        }
        if (!exactDrop && typeof meta.exact_drop_address === "string") {
          exactDrop = meta.exact_drop_address.trim();
        }
      }
    }

    const refCode =
      booking.reference_code || `CJ-${String(booking.id).slice(0, 6).toUpperCase()}`;
    const totalFare = Math.round(Number(booking.estimated_fare ?? 0) || 0);
    const advance10 = Math.round(totalFare * 0.1);
    const balance90 = Math.max(0, totalFare - advance10);

    const pdfBytes = await buildPartialBookingPdf({
      refCode,
      customerName: formatCustomerName(booking.customer_name),
      pickupLocation: booking.pickup_location || "Pickup",
      dropLocation: booking.drop_location || "Drop",
      exactPickupAddress: exactPickup || undefined,
      exactDropAddress: exactDrop || undefined,
      scheduleDate: formatScheduleDateText(booking.travel_date),
      scheduleTime: formatScheduleTimeText(booking.travel_time),
      tripType: booking.trip_type || "outstation",
      passengers: Number(booking.passengers ?? 1) || 1,
      vehicleType:
        String(assignedVehicle?.category ?? "").trim() ||
        String(booking.vehicle_category ?? "").trim() ||
        "Cab",
      maskedRc: maskRcNumber(assignedVehicle?.registration_number),
      maskedDriverName: maskDriverName(assignedDriver?.full_name),
      maskedDriverPhone: assignedDriver?.phone
        ? maskPhone(assignedDriver.phone)
        : "Protected until 10% advance",
      totalFare,
      advance10,
      balance90,
    });

    const isDownload = req.nextUrl.searchParams.get("download") === "1";
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${isDownload ? "attachment" : "inline"}; filename="Cabjatra-${refCode}-Partial.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err: any) {
    console.error("[bookings/[id]/partial-pdf GET]", err);
    return NextResponse.json(
      { error: err?.message ?? "Failed to generate partial PDF." },
      { status: 500 }
    );
  }
}
