import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
import { isSuperAdmin, maskEmail, maskPhone } from "@/lib/adminRole";
import { getAdminSessionFromRequest } from "@/lib/server/adminSession";

export async function GET(req: NextRequest) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const allowRaw = isSuperAdmin(session.role);
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        connected: false,
        message:
          "Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local to load live Supabase data.",
        bookings: [],
        partners: [],
        fleet: [],
      },
      { status: 200 }
    );
  }

  try {
    const supabase = getSupabaseAdmin();

    const [bookingsRes, assignmentsRes, eventsRes, partnersRes, fleetRes] =
      await Promise.all([
        supabase
          .from("bookings")
          .select("*")
          .order("last_activity_at", { ascending: false }),
        supabase
          .from("booking_assignments")
          .select(
            "id, booking_id, partner_id, vehicle_id, driver_id, is_current, assigned_at, partners(id, partner_code, name, phone, city), vehicles(id, vehicle_code, registration_number, model, category), drivers(id, driver_code, full_name, phone)"
          )
          .eq("is_current", true),
        supabase
          .from("booking_events")
          .select("*")
          .order("created_at", { ascending: true }),
        supabase
          .from("partners")
          .select("id, partner_code, name, contact_person, phone, city, is_active")
          .order("partner_code", { ascending: true }),
        supabase.from("fleet_overview").select("*"),
      ]);

    if (bookingsRes.error) throw bookingsRes.error;
    if (partnersRes.error) throw partnersRes.error;
    if (fleetRes.error) throw fleetRes.error;

    const assignmentByBooking = new Map<string, any>();
    for (const a of assignmentsRes.data ?? []) {
      assignmentByBooking.set(a.booking_id, a);
    }

    const eventsByBooking = new Map<string, any[]>();
    for (const ev of eventsRes.data ?? []) {
      const list = eventsByBooking.get(ev.booking_id) ?? [];
      list.push(ev);
      eventsByBooking.set(ev.booking_id, list);
    }

    const enrichedBookings = (bookingsRes.data ?? []).map((b: any) => {
      const assignment = assignmentByBooking.get(b.id) ?? null;
      const safeAssignment =
        assignment && !allowRaw
          ? {
              ...assignment,
              partners: assignment.partners
                ? {
                    ...assignment.partners,
                    phone: maskPhone(assignment.partners.phone),
                  }
                : null,
              drivers: assignment.drivers
                ? {
                    ...assignment.drivers,
                    phone: maskPhone(assignment.drivers.phone),
                  }
                : null,
            }
          : assignment;
      return {
        ...b,
        phone: allowRaw ? b.phone : maskPhone(b.phone),
        email: allowRaw ? b.email : maskEmail(b.email),
        assignment: safeAssignment,
        events: eventsByBooking.get(b.id) ?? [],
      };
    });

    const safePartners = (partnersRes.data ?? []).map((p: any) =>
      allowRaw ? p : { ...p, phone: maskPhone(p.phone) }
    );

    const safeFleet = (fleetRes.data ?? []).map((f: any) =>
      allowRaw
        ? f
        : {
            ...f,
            driver_phone: maskPhone(f.driver_phone),
            partner_phone: maskPhone(f.partner_phone),
          }
    );

    return NextResponse.json({
      connected: true,
      bookings: enrichedBookings,
      partners: safePartners,
      fleet: safeFleet,
    });
  } catch (err: any) {
    console.error("[admin/bookings GET]", err);
    return NextResponse.json(
      {
        connected: false,
        error: "Failed to fetch bookings.",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase credentials are not configured in .env.local." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const customerName = String(body.customer_name ?? "").trim();
    const phone = String(body.phone ?? "").trim();

    if (!customerName || !phone) {
      return NextResponse.json(
        { error: "Customer name and phone are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    // Generate next sequential CJ-XXXX code
    const { count } = await supabase
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .not("reference_code", "is", null);

    const referenceCode = `CJ-${1001 + (count ?? 0)}`;
    const estimatedFareRaw = String(body.estimated_fare ?? "")
      .replace(/[^\d.]/g, "")
      .trim();
    const estimatedFare = estimatedFareRaw ? Number(estimatedFareRaw) : null;

    const { data: booking, error } = await supabase
      .from("bookings")
      .insert({
        reference_code: referenceCode,
        customer_name: customerName,
        phone,
        pickup_location: body.pickup_location || "Bhubaneswar",
        drop_location: body.drop_location || "Puri",
        travel_date: body.travel_date || null,
        travel_time: body.travel_time || null,
        trip_type: body.trip_type || "airport",
        vehicle_category: body.vehicle_category || "Prime Sedan",
        estimated_fare: estimatedFare,
        booking_status: "BOOKING_RECEIVED",
        form_status: "SUBMITTED",
        partner_status: "NOT_ASSIGNED",
        cab_status: "NOT_ALLOCATED",
        is_submitted: true,
        follow_up_status: "CONVERTED",
        source_page: "/admin",
        submitted_at: new Date().toISOString(),
        last_activity_at: new Date().toISOString(),
      })
      .select("*")
      .single();

    if (error) throw error;

    const exactPickupAddress = String(body.exact_pickup_address ?? "").trim();
    const exactDropAddress = String(body.exact_drop_address ?? "").trim();

    await supabase.from("booking_events").insert({
      booking_id: booking.id,
      previous_status: null,
      new_status: "BOOKING_RECEIVED",
      action: "Booking created by Admin",
      actor_role: "admin",
      metadata: {
        role: session.role,
        ...(exactPickupAddress ? { exact_pickup_address: exactPickupAddress } : {}),
        ...(exactDropAddress ? { exact_drop_address: exactDropAddress } : {}),
      },
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (err: any) {
    console.error("[admin/bookings POST]", err);
    return NextResponse.json(
      { error: "Failed to create booking." },
      { status: 500 }
    );
  }
}
