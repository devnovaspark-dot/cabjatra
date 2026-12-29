import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/admin";
import { isSuperAdmin, maskEmail, maskPhone } from "@/lib/adminRole";
import { getAdminSessionFromRequest } from "@/lib/server/adminSession";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ALLOWED_STATUSES = [
  "INCOMPLETE_BOOKING",
  "BOOKING_RECEIVED",
  "PARTNER_ASSIGNED",
  "CAB_ALLOCATED",
  "DETAILS_PARTIALLY_SHARED",
  "BOOKING_CONFIRMED",
  "TRIP_COMPLETED",
  "CANCELLED",
] as const;

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const allowRaw = isSuperAdmin(session.role);

  try {
    const { id } = await context.params;
    if (!UUID_REGEX.test(id)) {
      return NextResponse.json({ error: "Invalid booking ID." }, { status: 400 });
    }
    const supabase = getSupabaseAdmin();

    const [bookingRes, assignmentRes, eventsRes, partnersRes, fleetRes] =
      await Promise.all([
        supabase.from("bookings").select("*").eq("id", id).single(),
        supabase
          .from("booking_assignments")
          .select(
            "id, booking_id, partner_id, vehicle_id, driver_id, is_current, assigned_at, partners(id, partner_code, name, contact_person, phone, city), vehicles(id, vehicle_code, registration_number, model, category, seating_capacity, per_km_rate), drivers(id, driver_code, full_name, phone, license_number)"
          )
          .eq("booking_id", id)
          .eq("is_current", true)
          .maybeSingle(),
        supabase
          .from("booking_events")
          .select("*")
          .eq("booking_id", id)
          .order("created_at", { ascending: true }),
        supabase
          .from("partners")
          .select("id, partner_code, name, contact_person, phone, city, is_active")
          .order("partner_code", { ascending: true }),
        supabase.from("fleet_overview").select("*"),
      ]);

    if (bookingRes.error || !bookingRes.data) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    const rawAssignment = assignmentRes.data ?? null;
    const safeAssignment =
      rawAssignment && !allowRaw
        ? {
            ...rawAssignment,
            partners: rawAssignment.partners
              ? {
                  ...rawAssignment.partners,
                  phone: maskPhone((rawAssignment.partners as any).phone),
                }
              : null,
            drivers: rawAssignment.drivers
              ? {
                  ...rawAssignment.drivers,
                  phone: maskPhone((rawAssignment.drivers as any).phone),
                }
              : null,
          }
        : rawAssignment;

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

    const eventsList = eventsRes.data ?? [];
    // Resolve latest adults, children, luggage, and exact pickup/drop addresses stored in booking_events.metadata
    let latestAdults: number | null = null;
    let latestChildren: number | null = null;
    let latestLuggage: number | null = null;
    let latestExactPickup: string | null = null;
    let latestExactDrop: string | null = null;
    for (let i = eventsList.length - 1; i >= 0; i--) {
      const meta = (eventsList[i] as any)?.metadata;
      if (meta && typeof meta === "object") {
        if (latestAdults === null && typeof meta.adults === "number") {
          latestAdults = meta.adults;
        }
        if (latestChildren === null && typeof meta.children === "number") {
          latestChildren = meta.children;
        }
        if (latestLuggage === null && typeof meta.luggage === "number") {
          latestLuggage = meta.luggage;
        }
        if (
          latestExactPickup === null &&
          typeof meta.exact_pickup_address === "string"
        ) {
          latestExactPickup = meta.exact_pickup_address;
        }
        if (
          latestExactDrop === null &&
          typeof meta.exact_drop_address === "string"
        ) {
          latestExactDrop = meta.exact_drop_address;
        }
      }
    }

    const totalPax = bookingRes.data.passengers ?? 1;
    const resolvedAdults = latestAdults !== null ? latestAdults : totalPax;
    const resolvedChildren = latestChildren !== null ? latestChildren : 0;
    const resolvedLuggage = latestLuggage !== null ? latestLuggage : 0;

    // Fallback for bookings created before exact_pickup_address / exact_drop_address
    // were stored in booking_events metadata (they were concatenated into notes)
    let resolvedNotes = bookingRes.data.notes ?? null;
    if (typeof resolvedNotes === "string" && resolvedNotes.trim()) {
      const parts = resolvedNotes.split("|").map((part: string) => part.trim()).filter(Boolean);
      const remainingParts: string[] = [];
      for (const part of parts) {
        if (/^Pickup Address:\s*/i.test(part)) {
          const val = part.replace(/^Pickup Address:\s*/i, "").trim();
          if (latestExactPickup === null && val) latestExactPickup = val;
        } else if (/^Drop Address:\s*/i.test(part)) {
          const val = part.replace(/^Drop Address:\s*/i, "").trim();
          if (latestExactDrop === null && val) latestExactDrop = val;
        } else {
          remainingParts.push(part);
        }
      }
      resolvedNotes = remainingParts.length > 0 ? remainingParts.join(" | ") : null;
    }

    return NextResponse.json({
      booking: {
        ...bookingRes.data,
        notes: resolvedNotes,
        phone: allowRaw ? bookingRes.data.phone : maskPhone(bookingRes.data.phone),
        email: allowRaw ? bookingRes.data.email : maskEmail(bookingRes.data.email),
        raw_phone: bookingRes.data.phone ?? null,
        raw_email: bookingRes.data.email ?? null,
        adults: resolvedAdults,
        children: resolvedChildren,
        luggage: resolvedLuggage,
        exact_pickup_address: latestExactPickup ?? "",
        exact_drop_address: latestExactDrop ?? "",
        assignment: safeAssignment,
        events: eventsList,
      },
      partners: safePartners,
      fleet: safeFleet,
    });
  } catch (err: any) {
    console.error("[admin/bookings/[id] GET]", err);
    return NextResponse.json(
      { error: "Failed to load booking details." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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
    const { id } = await context.params;
    if (!UUID_REGEX.test(id)) {
      return NextResponse.json({ error: "Invalid booking ID." }, { status: 400 });
    }
    const body = await req.json();
    const supabase = getSupabaseAdmin();

    const { data: current, error: fetchError } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !current) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    const updates: Record<string, any> = {
      last_activity_at: new Date().toISOString(),
    };
    let actionLabel = "Booking updated";

    const actorRole = isSuperAdmin(session.role)
      ? "super_admin"
      : "customer_service";

    const editableStringFields = [
      "customer_name",
      "phone",
      "email",
      "pickup_location",
      "drop_location",
      "travel_date",
      "travel_time",
      "trip_type",
      "vehicle_category",
      "flight_number",
    ] as const;

    let editedDetails = false;
    for (const field of editableStringFields) {
      if (field in body) {
        const val = body[field];
        const strVal =
          val === null || val === undefined ? "" : String(val).trim();
        // Never overwrite real phone/email with a masked string containing '*'
        if ((field === "phone" || field === "email") && strVal.includes("*")) {
          continue;
        }
        // For Customer Service, leaving phone/email empty keeps the existing DB value
        if (
          (field === "phone" || field === "email") &&
          actorRole === "customer_service" &&
          strVal === "" &&
          current[field]
        ) {
          continue;
        }
        updates[field] = strVal === "" ? null : strVal;
        editedDetails = true;
      }
    }

    const eventMeta: Record<string, any> = { role: actorRole };

    if ("adults" in body || "children" in body || "luggage" in body) {
      const ad = Math.max(0, Number(body.adults ?? 0) || 0);
      const ch = Math.max(0, Number(body.children ?? 0) || 0);
      const lg = Math.max(0, Number(body.luggage ?? 0) || 0);
      if ("adults" in body) eventMeta.adults = ad;
      if ("children" in body) eventMeta.children = ch;
      if ("luggage" in body) eventMeta.luggage = lg;
      if ("adults" in body || "children" in body) {
        const sumPax = ad + ch;
        updates.passengers = sumPax > 0 ? sumPax : current.passengers;
      }
      editedDetails = true;
    } else if ("passengers" in body) {
      const p = Number(body.passengers);
      updates.passengers = !Number.isNaN(p) && p > 0 ? p : null;
      editedDetails = true;
    }

    if (editedDetails) {
      actionLabel = body.edit_summary
        ? String(body.edit_summary)
        : "Booking details updated";
    }

    // Optional notes update
    if (typeof body.notes === "string") {
      updates.notes = body.notes.trim() || null;
      if (!editedDetails) actionLabel = "Customer / booking note updated";
    }

    // Optional append-only Support Team Note (preserves customer note in bookings.notes)
    if (typeof body.support_note === "string" && body.support_note.trim()) {
      actionLabel = `Support Note: ${body.support_note.trim()}`;
    }

    // Optional Partial Data Share audit summary (before 10% advance)
    if (typeof body.partial_share_summary === "string" && body.partial_share_summary.trim()) {
      actionLabel = body.partial_share_summary.trim();
      eventMeta.partial_data_shared = true;
    }

    // Optional Exact Pickup / Drop Addresses confirmed by Customer Support (kept separate from main booking route)
    if (typeof body.exact_pickup_address === "string") {
      eventMeta.exact_pickup_address = body.exact_pickup_address.trim();
      editedDetails = true;
    }
    if (typeof body.exact_drop_address === "string") {
      eventMeta.exact_drop_address = body.exact_drop_address.trim();
      editedDetails = true;
    }

    // Optional estimated/final fare update
    if (body.estimated_fare !== undefined && body.estimated_fare !== "") {
      const cleaned = Number(String(body.estimated_fare).replace(/[^\d.]/g, ""));
      if (!Number.isNaN(cleaned) && cleaned > 0) {
        updates.estimated_fare = cleaned;
      }
    }

    // Handle direct status change
    if (body.booking_status) {
      if (!ALLOWED_STATUSES.includes(body.booking_status)) {
        return NextResponse.json(
          { error: `Invalid booking status: ${body.booking_status}` },
          { status: 400 }
        );
      }
      updates.booking_status = body.booking_status;
      actionLabel = `Status changed to ${body.booking_status}`;

      if (body.booking_status === "BOOKING_RECEIVED" && !current.is_submitted) {
        updates.is_submitted = true;
        updates.form_status = "SUBMITTED";
        updates.follow_up_status = "CONVERTED";
        updates.submitted_at = new Date().toISOString();
        if (!current.reference_code) {
          const { count } = await supabase
            .from("bookings")
            .select("id", { count: "exact", head: true })
            .not("reference_code", "is", null);
          updates.reference_code = `CJ-${1001 + (count ?? 0)}`;
        }
        actionLabel = "Incomplete booking converted to BOOKING_RECEIVED";
      }

      if (body.booking_status === "TRIP_COMPLETED") {
        actionLabel = body.completion_note
          ? `Trip marked completed — ${String(body.completion_note).trim()}`
          : "Trip marked completed";
      }
    }

    // Handle Partner Assignment (Step 03) & Cab Allocation (Step 04)
    if (body.partner_id) {
      await supabase
        .from("booking_assignments")
        .update({ is_current: false })
        .eq("booking_id", id)
        .eq("is_current", true);

      const assignmentPayload: Record<string, any> = {
        booking_id: id,
        partner_id: body.partner_id,
        is_current: true,
        assigned_by: "Admin",
      };

      updates.partner_status = "ASSIGNED";
      if (!body.booking_status) {
        updates.booking_status = "PARTNER_ASSIGNED";
      }

      if (body.vehicle_code) {
        const { data: veh } = await supabase
          .from("vehicles")
          .select("id, partner_id, default_driver_id, registration_number")
          .eq("vehicle_code", body.vehicle_code)
          .single();

        if (veh) {
          assignmentPayload.partner_id = veh.partner_id;
          assignmentPayload.vehicle_id = veh.id;
          assignmentPayload.driver_id = veh.default_driver_id;
          updates.partner_status = "ACCEPTED";
          updates.cab_status = "ALLOCATED";
          updates.booking_status = "CAB_ALLOCATED";
          actionLabel = `Cab ${veh.registration_number} (${body.vehicle_code}) allocated`;
        }
      } else {
        actionLabel = "Partner assigned to booking";
      }

      const { error: assignErr } = await supabase
        .from("booking_assignments")
        .insert(assignmentPayload);

      if (assignErr) throw assignErr;
    }

    // Handle manual confirmation of Cab & Driver (RC, Driver Name, Driver Phone) + AiSensy Ready flag
    const confirmAiSensyReady = Boolean(body.confirm_aisensy_ready);
    if (confirmAiSensyReady) {
      const rcNum = String(body.rc_number ?? "").trim();
      const drvName = String(body.driver_name ?? "").trim();
      const drvPhone = String(body.driver_phone ?? "").trim();
      const vehType = String(body.vehicle_category ?? updates.vehicle_category ?? current.vehicle_category ?? "").trim();

      if (vehType) {
        updates.vehicle_category = vehType;
      }
      if (!body.booking_status && current.booking_status !== "TRIP_COMPLETED") {
        updates.cab_status = "ALLOCATED";
        updates.booking_status = "CAB_ALLOCATED";
      }

      // If a current assignment exists and manual RC/driver fields were updated, sync them where possible
      if (body.vehicle_code || body.partner_id) {
        // already handled above in booking_assignments block
      } else if (rcNum || drvName || (drvPhone && !drvPhone.includes("*"))) {
        const { data: currAssign } = await supabase
          .from("booking_assignments")
          .select("id, vehicle_id, driver_id")
          .eq("booking_id", id)
          .eq("is_current", true)
          .maybeSingle();

        if (currAssign?.vehicle_id && rcNum) {
          await supabase
            .from("vehicles")
            .update({ registration_number: rcNum })
            .eq("id", currAssign.vehicle_id);
        }
        if (currAssign?.driver_id && (drvName || (drvPhone && !drvPhone.includes("*")))) {
          const drvUpdates: Record<string, string> = {};
          if (drvName) drvUpdates.full_name = drvName;
          if (drvPhone && !drvPhone.includes("*")) drvUpdates.phone = drvPhone;
          if (Object.keys(drvUpdates).length > 0) {
            await supabase
              .from("drivers")
              .update(drvUpdates)
              .eq("id", currAssign.driver_id);
          }
        }
      }

      const safeDrvPhone = drvPhone ? maskPhone(drvPhone) : "On file";
      actionLabel = `Verified & ready to sync with AiSensy (${vehType || "Cab"}${rcNum ? ` · ${rcNum}` : ""}${drvName ? ` · Driver: ${drvName}` : ""}${drvPhone ? ` · ${safeDrvPhone}` : ""})`;
    }

    const { data: updated, error: updateErr } = await supabase
      .from("bookings")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (updateErr) {
      if (String(updateErr.message).includes("bookings_booking_status_check")) {
        return NextResponse.json(
          {
            error:
              "Run the 7-step booking_status constraint SQL in Supabase SQL Editor to enable P. Data Shared, Booking Confirmed, and Completed.",
          },
          { status: 400 }
        );
      }
      throw updateErr;
    }

    const { error: eventErr } = await supabase.from("booking_events").insert({
      booking_id: id,
      previous_status: current.booking_status,
      new_status: updated.booking_status,
      action: actionLabel,
      actor_role: "admin",
      metadata: eventMeta,
    });

    if (eventErr) {
      throw eventErr;
    }

    return NextResponse.json({
      booking: {
        ...updated,
        phone: actorRole === "super_admin" ? updated.phone : maskPhone(updated.phone),
        email: actorRole === "super_admin" ? updated.email : maskEmail(updated.email),
      },
      aisensy_ready: confirmAiSensyReady,
    });
  } catch (err: any) {
    console.error("[admin/bookings/[id] PATCH]", err);
    return NextResponse.json(
      { error: "Failed to update booking." },
      { status: 500 }
    );
  }
}
