"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileClock,
  Flag,
  Inbox,
  Lightbulb,
  Mail,
  MapPin,
  MessageSquare,
  Pencil,
  Phone,
  Plane,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Timer,
  User,
  Users,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import { FleetRow } from "../../_components/FleetPanel";
import { computeExpectedFare } from "@/lib/fare";
import {
  AdminRole,
  formatEmailForRole,
  formatPhoneForRole,
  getRoleLabel,
  getStoredAdminSession,
  isSuperAdmin,
} from "@/lib/adminRole";

type StepStatus =
  | "INCOMPLETE_BOOKING"
  | "BOOKING_RECEIVED"
  | "PARTNER_ASSIGNED"
  | "CAB_ALLOCATED"
  | "DETAILS_PARTIALLY_SHARED"
  | "BOOKING_CONFIRMED"
  | "TRIP_COMPLETED"
  | "CANCELLED";

interface PartnerOption {
  id: string;
  partner_code: string;
  name: string;
  contact_person: string;
  phone: string;
  city: string;
}

interface BookingEvent {
  id: string;
  previous_status: string | null;
  new_status: string;
  action: string;
  actor_role: string;
  metadata?: { role?: string } | null;
  created_at: string;
}

interface DetailedBooking {
  id: string;
  reference_code: string | null;
  draft_id: string;
  customer_name: string | null;
  phone: string | null;
  email: string | null;
  pickup_location: string | null;
  drop_location: string | null;
  travel_date: string | null;
  travel_time: string | null;
  trip_type: string | null;
  vehicle_category: string | null;
  passengers: number | null;
  flight_number: string | null;
  notes: string | null;
  estimated_fare: number | null;
  booking_status: StepStatus;
  source_page: string | null;
  created_at: string;
  submitted_at: string | null;
  last_activity_at: string;
  assignment: {
    partner_id: string;
    assigned_at: string;
    partners?: {
      name: string;
      partner_code: string;
      contact_person: string;
      phone: string;
      city: string;
    } | null;
    vehicles?: {
      vehicle_code: string;
      registration_number: string;
      model: string;
      category: string;
      seating_capacity: number;
      per_km_rate: number;
    } | null;
    drivers?: {
      driver_code: string;
      full_name: string;
      phone: string;
      license_number: string;
    } | null;
  } | null;
  events: BookingEvent[];
}

const ORDERED_STEPS: { key: StepStatus; label: string }[] = [
  { key: "BOOKING_RECEIVED", label: "Received" },
  { key: "PARTNER_ASSIGNED", label: "Partner Assigned" },
  { key: "CAB_ALLOCATED", label: "Cab Allocated" },
  { key: "DETAILS_PARTIALLY_SHARED", label: "P. Data Shared" },
  { key: "BOOKING_CONFIRMED", label: "10% Advance Paid" },
  { key: "TRIP_COMPLETED", label: "Completed" },
];

const NEXT_STEP_GUIDE: Record<StepStatus, string> = {
  INCOMPLETE_BOOKING:
    "Call or WhatsApp the customer to collect missing details, then move to Received.",
  BOOKING_RECEIVED:
    "Verify route & customer details with the caller, then assign a fleet partner.",
  PARTNER_ASSIGNED:
    "Connect with the partner to confirm vehicle type, RC number, and driver details.",
  CAB_ALLOCATED:
    "Share partial cab & driver details with the customer before confirming the advance.",
  DETAILS_PARTIALLY_SHARED:
    "Confirm the 10% advance and verify all details (Ready for AiSensy) to lock the booking.",
  BOOKING_CONFIRMED:
    "Monitor the trip on schedule and collect the 90% balance upon drop-off to complete.",
  TRIP_COMPLETED: "All workflow steps are complete. Booking is finished.",
  CANCELLED: "Booking is cancelled. Click any step above to reactivate if needed.",
};

const STATUS_STYLE: Record<
  StepStatus,
  {
    label: string;
    badge: string;
    topBar: string;
    headerTint: string;
    cardBorder: string;
    stepActive: string;
    dot: string;
  }
> = {
  INCOMPLETE_BOOKING: {
    label: "Incomplete",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    topBar: "bg-amber-500",
    headerTint: "from-amber-50/90 via-amber-50/35 to-white",
    cardBorder: "border-amber-200/80",
    stepActive: "bg-amber-500 text-white shadow-xs",
    dot: "bg-amber-500",
  },
  BOOKING_RECEIVED: {
    label: "Received",
    badge: "bg-blue-50 text-blue-800 border-blue-200",
    topBar: "bg-blue-600",
    headerTint: "from-blue-50/90 via-blue-50/35 to-white",
    cardBorder: "border-blue-200/80",
    stepActive: "bg-blue-600 text-white shadow-xs",
    dot: "bg-blue-600",
  },
  PARTNER_ASSIGNED: {
    label: "Partner Assigned",
    badge: "bg-purple-50 text-purple-800 border-purple-200",
    topBar: "bg-purple-600",
    headerTint: "from-purple-50/90 via-purple-50/35 to-white",
    cardBorder: "border-purple-200/80",
    stepActive: "bg-purple-600 text-white shadow-xs",
    dot: "bg-purple-600",
  },
  CAB_ALLOCATED: {
    label: "Cab Allocated",
    badge: "bg-orange-50 text-orange-800 border-orange-200",
    topBar: "bg-orange-500",
    headerTint: "from-orange-50/90 via-orange-50/35 to-white",
    cardBorder: "border-orange-200/80",
    stepActive: "bg-orange-500 text-white shadow-xs",
    dot: "bg-orange-500",
  },
  DETAILS_PARTIALLY_SHARED: {
    label: "P. Data Shared",
    badge: "bg-teal-50 text-teal-800 border-teal-200",
    topBar: "bg-teal-600",
    headerTint: "from-teal-50/90 via-teal-50/35 to-white",
    cardBorder: "border-teal-200/80",
    stepActive: "bg-teal-600 text-white shadow-xs",
    dot: "bg-teal-600",
  },
  BOOKING_CONFIRMED: {
    label: "10% Advance Paid",
    badge: "bg-indigo-50 text-indigo-800 border-indigo-200",
    topBar: "bg-indigo-600",
    headerTint: "from-indigo-50/90 via-indigo-50/35 to-white",
    cardBorder: "border-indigo-200/80",
    stepActive: "bg-indigo-600 text-white shadow-xs",
    dot: "bg-indigo-600",
  },
  TRIP_COMPLETED: {
    label: "Trip Completed",
    badge: "bg-emerald-100/90 text-emerald-800 border-emerald-300",
    topBar: "bg-emerald-500",
    headerTint: "from-emerald-50 via-emerald-50/45 to-white",
    cardBorder: "border-emerald-200/90",
    stepActive: "bg-emerald-600 text-white shadow-xs",
    dot: "bg-emerald-500",
  },
  CANCELLED: {
    label: "Cancelled",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    topBar: "bg-rose-500",
    headerTint: "from-rose-50/90 via-rose-50/35 to-white",
    cardBorder: "border-rose-200/80",
    stepActive: "bg-rose-600 text-white shadow-xs",
    dot: "bg-rose-500",
  },
};

function prettyEventAction(text: string): string {
  return text
    .replaceAll("INCOMPLETE_BOOKING", "Incomplete")
    .replaceAll("BOOKING_RECEIVED", "Received")
    .replaceAll("PARTNER_ASSIGNED", "Partner Assigned")
    .replaceAll("CAB_ALLOCATED", "Cab Allocated")
    .replaceAll("DETAILS_PARTIALLY_SHARED", "P. Data Shared")
    .replaceAll("BOOKING_CONFIRMED", "10% Advance Paid")
    .replaceAll("TRIP_COMPLETED", "Trip Completed")
    .replaceAll("CANCELLED", "Cancelled");
}

function formatSourceLabel(source?: string | null): string {
  const raw = String(source ?? "").trim().toLowerCase();
  if (raw.includes("whatsapp") || raw.includes("aisensy")) return "WhatsApp Booking";
  if (raw === "/admin" || raw === "admin") return "Admin Console";
  return "Website Booking";
}

function getPickupStartIso(
  travelDate?: string | null,
  travelTime?: string | null
): string | null {
  if (!travelDate) return null;
  const timePart = travelTime ? travelTime.slice(0, 5) : "00:00";
  const d = new Date(`${travelDate}T${timePart}:00`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function formatDuration(startIso: string | null, endIso: string | null): string {
  if (!startIso) return "—";
  const start = new Date(startIso).getTime();
  const end = endIso ? new Date(endIso).getTime() : Date.now();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return "—";
  const totalMins = Math.floor((end - start) / 60000);
  const days = Math.floor(totalMins / 1440);
  const hours = Math.floor((totalMins % 1440) / 60);
  const mins = totalMins % 60;
  if (days > 0) return `${days}d ${hours}h ${mins}m`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${Math.max(1, mins)}m`;
}

function getLiveCounterParts(
  startIso: string | null,
  endIso: string | null,
  nowMs: number
): { days: number; hh: string; mm: string; ss: string } {
  if (!startIso) return { days: 0, hh: "00", mm: "00", ss: "00" };
  const start = new Date(startIso).getTime();
  const end = endIso ? new Date(endIso).getTime() : nowMs;
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
    return { days: 0, hh: "00", mm: "00", ss: "00" };
  }
  const totalSecs = Math.floor((end - start) / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  return {
    days,
    hh: String(hours).padStart(2, "0"),
    mm: String(mins).padStart(2, "0"),
    ss: String(secs).padStart(2, "0"),
  };
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatScheduleDate(raw: string | null): string {
  if (!raw) return "Not set";
  const d = new Date(`${raw}T00:00:00`);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatScheduleTime(raw: string | null): string {
  if (!raw) return "Not set";
  const [hStr, mStr] = raw.split(":");
  let h = parseInt(hStr, 10);
  if (Number.isNaN(h)) return raw;
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${String(h).padStart(2, "0")}:${mStr ?? "00"} ${ampm}`;
}

export default function BookingDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const bookingId = params?.id;

  const [booking, setBooking] = useState<DetailedBooking | null>(null);
  const [partners, setPartners] = useState<PartnerOption[]>([]);
  const [fleet, setFleet] = useState<FleetRow[]>([]);
  const [adminRole, setAdminRole] = useState<AdminRole>("customer_service");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Edit mode toggles for each section
  const [isEditingRoute, setIsEditingRoute] = useState(false);
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);
  const [isEditingAllocation, setIsEditingAllocation] = useState(false);
  const [isEditingFare, setIsEditingFare] = useState(false);

  // 2-click verify-before-save state
  const [routeVerifyStep, setRouteVerifyStep] = useState(false);
  const [customerVerifyStep, setCustomerVerifyStep] = useState(false);
  const [isFinalVerifyOpen, setIsFinalVerifyOpen] = useState(false);

  // Form states
  const [routeForm, setRouteForm] = useState({
    pickup_location: "",
    drop_location: "",
    travel_date: "",
    travel_time: "",
    trip_type: "outstation",
    vehicle_category: "Prime Sedan",
    passengers: "",
    flight_number: "",
  });

  const [customerForm, setCustomerForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const [selectedPartnerId, setSelectedPartnerId] = useState("");
  const [selectedVehicleCode, setSelectedVehicleCode] = useState("");
  const [confirmVehicleType, setConfirmVehicleType] = useState("");
  const [confirmRcNumber, setConfirmRcNumber] = useState("");
  const [confirmDriverName, setConfirmDriverName] = useState("");
  const [confirmDriverPhone, setConfirmDriverPhone] = useState("");
  const [fareInput, setFareInput] = useState("");
  const [paymentMode, setPaymentMode] = useState<"UPI" | "Cash" | "Online">("UPI");
  const [completionNote, setCompletionNote] = useState("");
  const [dispatchNoteDraft, setDispatchNoteDraft] = useState("");

  const syncForms = useCallback(
    (b: DetailedBooking, roleOverride?: AdminRole) => {
      const activeRole =
        roleOverride ?? getStoredAdminSession()?.role ?? "customer_service";
      const superMode = isSuperAdmin(activeRole);
      setRouteForm({
        pickup_location: b.pickup_location ?? "",
        drop_location: b.drop_location ?? "",
        travel_date: b.travel_date ?? "",
        travel_time: b.travel_time ? b.travel_time.slice(0, 5) : "",
        trip_type: b.trip_type ?? "outstation",
        vehicle_category: b.vehicle_category ?? "Prime Sedan",
        passengers: b.passengers ? String(b.passengers) : "",
        flight_number: b.flight_number ?? "",
      });
      setCustomerForm({
        customer_name: b.customer_name ?? "",
        // Keep phone/email blank in CS edit mode so real values are never revealed
        phone: superMode ? b.phone ?? "" : "",
        email: superMode ? b.email ?? "" : "",
        notes: b.notes ?? "",
      });
      setSelectedPartnerId(b.assignment?.partner_id ?? "");
      setSelectedVehicleCode(b.assignment?.vehicles?.vehicle_code ?? "");
      setConfirmVehicleType(
        b.assignment?.vehicles?.category ?? b.vehicle_category ?? "Prime Sedan"
      );
      setConfirmRcNumber(b.assignment?.vehicles?.registration_number ?? "");
      setConfirmDriverName(b.assignment?.drivers?.full_name ?? "");
      setConfirmDriverPhone(superMode ? b.assignment?.drivers?.phone ?? "" : "");
      setFareInput(b.estimated_fare ? String(b.estimated_fare) : "");
      setDispatchNoteDraft("");
      setRouteVerifyStep(false);
      setCustomerVerifyStep(false);
      // Open allocation form automatically only if unassigned
      setIsEditingAllocation(!b.assignment?.vehicles);
    },
    []
  );

  const loadBooking = useCallback(
    async (roleOverride?: AdminRole) => {
      if (!bookingId) return;
      const activeRole =
        roleOverride ?? getStoredAdminSession()?.role ?? "customer_service";
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/bookings/${bookingId}`, {
          cache: "no-store",
          headers: { "x-admin-role": activeRole },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load booking.");
        setBooking(data.booking);
        setPartners(data.partners ?? []);
        setFleet(data.fleet ?? []);
        syncForms(data.booking, activeRole);
      } catch (err: any) {
        setFeedback({
          type: "error",
          text: err?.message ?? "Unable to load booking.",
        });
      } finally {
        setLoading(false);
      }
    },
    [bookingId, syncForms]
  );

  useEffect(() => {
    const session = getStoredAdminSession();
    const resolvedRole = session?.role ?? "customer_service";
    setAdminRole(resolvedRole);
    loadBooking(resolvedRole);
  }, [loadBooking]);

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const patchBooking = async (
    payload: Record<string, any>,
    successMsg: string,
    afterSave?: () => void
  ) => {
    if (!booking) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/bookings/${booking.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-role": adminRole,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed.");
      await loadBooking(adminRole);
      setFeedback({ type: "success", text: successMsg });
      afterSave?.();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.message ?? "Failed to update booking.",
      });
    } finally {
      setSaving(false);
    }
  };

  const cabsForPartner = useMemo(() => {
    if (!selectedPartnerId) return fleet.slice(0, 30);
    const partnerObj = partners.find((p) => p.id === selectedPartnerId);
    if (!partnerObj) return fleet;
    return fleet.filter((f) => f.partner_code === partnerObj.partner_code);
  }, [fleet, partners, selectedPartnerId]);

  const completedEvent = useMemo(
    () =>
      booking?.events
        .slice()
        .reverse()
        .find((e) => e.new_status === "TRIP_COMPLETED") ?? null,
    [booking]
  );

  const receivedEvent = useMemo(
    () =>
      booking?.events.find((e) => e.new_status === "BOOKING_RECEIVED") ?? null,
    [booking]
  );

  const advancePaidEvent = useMemo(
    () =>
      booking?.events
        .slice()
        .reverse()
        .find((e) => e.new_status === "BOOKING_CONFIRMED") ?? null,
    [booking]
  );

  const allocatedEvent = useMemo(
    () =>
      booking?.events
        .slice()
        .reverse()
        .find((e) => e.new_status === "CAB_ALLOCATED") ?? null,
    [booking]
  );

  const isAiSensyReady = useMemo(
    () =>
      Boolean(
        booking?.events.some((e) =>
          e.action.toLowerCase().includes("ready to sync with aisensy")
        )
      ),
    [booking]
  );

  const selectedPartnerObj = useMemo(
    () => partners.find((p) => p.id === selectedPartnerId) ?? null,
    [partners, selectedPartnerId]
  );

  const code = booking
    ? booking.reference_code ?? `DR-${booking.draft_id.slice(0, 4).toUpperCase()}`
    : "";

  const currentIdx = booking
    ? ORDERED_STEPS.findIndex((s) => s.key === booking.booking_status)
    : -1;
  const isCancelled = booking?.booking_status === "CANCELLED";
  const isCompleted = booking?.booking_status === "TRIP_COMPLETED";
  const nextStep =
    booking?.booking_status === "INCOMPLETE_BOOKING"
      ? ORDERED_STEPS[0]
      : currentIdx >= 0 && currentIdx < ORDERED_STEPS.length - 1
      ? ORDERED_STEPS[currentIdx + 1]
      : null;

  const expectedFare = useMemo(
    () =>
      booking
        ? computeExpectedFare({
            tripType: booking.trip_type,
            vehicleCategory: booking.vehicle_category,
            pickup: booking.pickup_location,
            drop: booking.drop_location,
          })
        : 0,
    [booking]
  );

  const manualFareNum = Number(fareInput.replace(/[^\d.]/g, "")) || 0;
  const totalFareNum = manualFareNum || booking?.estimated_fare || expectedFare;
  const isAutoEstimated = !manualFareNum && !booking?.estimated_fare && expectedFare > 0;
  const advance10 = Math.round(totalFareNum * 0.1);
  const balance90 = Math.max(0, totalFareNum - advance10);

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-slate-900">
      {/* Branded Navy Top Bar */}
      <header className="sticky top-0 z-30 bg-[#000B3B] border-b border-white/10 px-4 sm:px-8 py-3 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/10 px-3 py-1.5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FEC401]" />
              Back to Bookings
            </Link>
            <div className="h-5 w-px bg-white/15 hidden sm:block" />
            <Image
              src="/images/Cabjatra@2x.webp"
              alt="CabJatra"
              width={112}
              height={35}
              className="h-7 w-auto object-contain hidden sm:block rounded-md"
            />
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                isSuperAdmin(adminRole)
                  ? "bg-indigo-500/20 text-indigo-100 border-indigo-400/30"
                  : "bg-[#FEC401]/15 text-[#FEC401] border-[#FEC401]/30"
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              {getRoleLabel(adminRole)}
            </span>

            <button
              type="button"
              onClick={() => loadBooking(adminRole)}
              className="p-2 rounded-lg border border-white/15 bg-white/10 hover:bg-white/15 text-white/90 cursor-pointer transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            {booking && !isCompleted && !isCancelled && nextStep && nextStep.key !== "TRIP_COMPLETED" && (
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  patchBooking(
                    { booking_status: nextStep.key },
                    `Moved to ${nextStep.label}`
                  )
                }
                className="px-3.5 py-2 rounded-lg bg-[#FEC401] hover:bg-[#eab308] text-[#000B3B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-sm transition-colors"
              >
                <span>Move to {nextStep.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {feedback && (
        <div
          className={`fixed top-20 right-4 sm:right-6 z-[10060] max-w-sm rounded-xl px-4 py-3 text-xs font-semibold border shadow-lg flex items-center gap-3 ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-700"
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="opacity-60 hover:opacity-100 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <main className="max-w-6xl mx-auto p-4 sm:p-8 space-y-5">
        {loading && !booking ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-xs text-slate-400">
            Loading booking...
          </div>
        ) : !booking ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <p className="text-sm font-bold text-slate-900">Booking not found</p>
            <button
              type="button"
              onClick={() => router.push("/admin")}
              className="px-4 py-2 rounded-lg bg-[#000B3B] text-white text-xs font-semibold cursor-pointer"
            >
              Return to Admin
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {/* Header + Dynamic Status-Reactive Banner & Connected Stepper */}
            {(() => {
              const stTheme = STATUS_STYLE[booking.booking_status] ?? STATUS_STYLE.INCOMPLETE_BOOKING;
              const StatusIconMap: Record<StepStatus, React.ElementType> = {
                INCOMPLETE_BOOKING: FileClock,
                BOOKING_RECEIVED: Inbox,
                PARTNER_ASSIGNED: Building2,
                CAB_ALLOCATED: Car,
                DETAILS_PARTIALLY_SHARED: Share2,
                BOOKING_CONFIRMED: ShieldCheck,
                TRIP_COMPLETED: CheckCircle2,
                CANCELLED: XCircle,
              };
              const HeroIcon = StatusIconMap[booking.booking_status] ?? FileClock;
              const progressPct =
                isCancelled || currentIdx < 0
                  ? 0
                  : Math.round((currentIdx / (ORDERED_STEPS.length - 1)) * 100);
              const STEP_ICONS = [Inbox, Building2, Car, Share2, ShieldCheck, CheckCircle2];

              return (
                <div
                  className={`bg-white rounded-2xl border overflow-hidden shadow-[0_6px_28px_-10px_rgba(15,23,42,0.12)] transition-all duration-300 ${stTheme.cardBorder}`}
                >
                  {/* Dynamic Graphic Hero Banner (no top stripe) */}
                  <div className={`relative overflow-hidden bg-gradient-to-br px-5 sm:px-7 py-6 sm:py-7 transition-all duration-300 ${stTheme.headerTint}`}>
                    {/* Soft corner radial glow matching status */}
                    <div
                      className={`pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full opacity-[0.09] blur-3xl transition-colors duration-300 ${stTheme.topBar}`}
                      aria-hidden="true"
                    />
                    {/* Subtle geometric background graphic */}
                    <svg
                      className="pointer-events-none absolute right-0 top-0 h-full w-64 opacity-[0.07] text-slate-900"
                      viewBox="0 0 260 120"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="215" cy="24" r="72" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="215" cy="24" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
                      <circle cx="215" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M120 110 L170 60 L215 80 L255 30" stroke="currentColor" strokeWidth="1.5" />
                    </svg>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-md transition-colors duration-300 ${stTheme.stepActive}`}
                        >
                          <HeroIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(code);
                                setCopied(true);
                                setTimeout(() => setCopied(false), 1500);
                              }}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#000B3B] bg-white hover:bg-slate-50 border border-slate-200/90 px-2.5 py-1 rounded-lg tabular-nums cursor-pointer shadow-2xs"
                            >
                              {code}
                              {copied ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-slate-400" />
                              )}
                            </button>
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors duration-300 ${stTheme.badge}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${stTheme.dot}`} />
                              {stTheme.label}
                            </span>
                            {isAiSensyReady && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow-2xs">
                                <CheckCircle2 className="w-3 h-3" />
                                Ready for AiSensy
                              </span>
                            )}
                          </div>
                          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1.5 tracking-tight truncate">
                            {booking.customer_name || "Anonymous Visitor"}
                          </h1>
                        </div>
                      </div>

                      {/* Direct Status Selector */}
                      <div className="flex items-center gap-2 bg-white/85 backdrop-blur-xs border border-slate-200/80 rounded-xl px-3 py-2 shadow-2xs">
                        <label
                          htmlFor="status-select"
                          className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider"
                        >
                          Status
                        </label>
                        <select
                          id="status-select"
                          value={booking.booking_status}
                          disabled={saving}
                          onChange={(e) =>
                            patchBooking(
                              { booking_status: e.target.value },
                              `Status updated to ${STATUS_STYLE[e.target.value as StepStatus]?.label ?? e.target.value}`
                            )
                          }
                          className="bg-transparent text-xs font-bold text-[#000B3B] cursor-pointer focus:outline-none pr-1"
                        >
                          {booking.booking_status === "INCOMPLETE_BOOKING" && (
                            <option value="INCOMPLETE_BOOKING">Incomplete (Draft)</option>
                          )}
                          <option value="BOOKING_RECEIVED">1. Received</option>
                          <option value="PARTNER_ASSIGNED">2. Partner Assigned</option>
                          <option value="CAB_ALLOCATED">3. Cab Allocated</option>
                          <option value="DETAILS_PARTIALLY_SHARED">4. P. Data Shared</option>
                          <option value="BOOKING_CONFIRMED">5. 10% Advance Paid</option>
                          <option value="TRIP_COMPLETED">6. Trip Completed</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Skeuomorphic Connected Visual Stepper */}
                  <div className="px-5 sm:px-7 py-6 border-t border-slate-200/70 bg-gradient-to-b from-slate-50/70 to-white">
                    {isCancelled && (
                      <div className="mb-4 rounded-xl bg-rose-50/80 border border-rose-200/80 px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
                          <XCircle className="w-3.5 h-3.5" />
                          Booking cancelled — click any step below to reactivate.
                        </span>
                      </div>
                    )}
                    <div className={`relative ${isCancelled ? "opacity-55" : ""}`}>
                      {/* Recessed grooved track rail — stops dead-center at first & last icons (6 columns -> 8.33%) */}
                      <div className="hidden sm:block absolute top-[19px] left-[8.33%] right-[8.33%] h-2 rounded-full bg-slate-200/90 shadow-[inset_0_2px_4px_rgba(15,23,42,0.18),0_1px_0_rgba(255,255,255,0.9)] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_1px_2px_rgba(15,23,42,0.2)] ${stTheme.topBar}`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-6 gap-3 sm:gap-1">
                        {ORDERED_STEPS.map((st, idx) => {
                          const StepIcon = STEP_ICONS[idx] ?? CheckCircle2;
                          const isCurrent = !isCancelled && currentIdx === idx;
                          const isDone = !isCancelled && currentIdx > idx;
                          return (
                            <button
                              key={st.key}
                              type="button"
                              disabled={saving}
                              onClick={() =>
                                patchBooking(
                                  { booking_status: st.key },
                                  `Status updated to ${st.label}`
                                )
                              }
                              className="group flex sm:flex-col items-center sm:text-center gap-2.5 sm:gap-2.5 cursor-pointer focus:outline-none"
                            >
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 border-2 ${
                                  isCurrent
                                    ? `${stTheme.stepActive} border-white shadow-[0_6px_14px_rgba(15,23,42,0.22),0_2px_4px_rgba(15,23,42,0.12),inset_0_2px_2px_rgba(255,255,255,0.5)] ring-4 ring-slate-200/80`
                                    : isDone
                                    ? "bg-gradient-to-b from-emerald-400 to-emerald-600 text-white border-emerald-500/80 shadow-[0_4px_10px_rgba(16,185,129,0.35),0_1px_2px_rgba(0,0,0,0.15),inset_0_2px_1px_rgba(255,255,255,0.45)]"
                                    : "bg-gradient-to-b from-white to-slate-100 text-slate-400 border-slate-300/80 shadow-[0_2px_5px_rgba(15,23,42,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] group-hover:border-slate-400 group-hover:text-slate-600"
                                }`}
                              >
                                {isDone ? (
                                  <Check className="w-4 h-4 stroke-[2.75] drop-shadow-2xs" />
                                ) : (
                                  <StepIcon className="w-4 h-4 drop-shadow-2xs" />
                                )}
                              </div>
                              <span
                                className={`text-[11.5px] font-semibold transition-colors leading-tight ${
                                  isCurrent
                                    ? "text-slate-900 font-bold"
                                    : isDone
                                    ? "text-emerald-700"
                                    : "text-slate-400 group-hover:text-slate-600"
                                }`}
                              >
                                {st.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Dedicated Trip Duration & Live Counter Section */}
            <div className="bg-white rounded-2xl border border-slate-200/85 p-4 sm:p-5 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Segmented Precision Counter Panel (Booking Received -> 10% Advance Paid) */}
                {(() => {
                  const isDraftOnly = booking.booking_status === "INCOMPLETE_BOOKING";
                  const isAdvancePaidOrBeyond = currentIdx >= 4; // 10% Advance Paid or Completed
                  const timerStartIso = isDraftOnly
                    ? null
                    : receivedEvent?.created_at ??
                      booking.submitted_at ??
                      booking.created_at;
                  const timerEndIso = isAdvancePaidOrBeyond
                    ? advancePaidEvent?.created_at ??
                      completedEvent?.created_at ??
                      booking.last_activity_at
                    : null;

                  const parts = getLiveCounterParts(
                    timerStartIso,
                    timerEndIso,
                    nowMs
                  );
                  const units = [
                    ...(parts.days > 0 ? [{ label: "DAYS", val: String(parts.days).padStart(2, "0") }] : []),
                    { label: "HRS", val: parts.hh },
                    { label: "MIN", val: parts.mm },
                    { label: "SEC", val: parts.ss },
                  ];
                  return (
                    <div className="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200/90 p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          {isAdvancePaidOrBeyond ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          ) : !isCancelled && !isDraftOnly ? (
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                          )}
                          Booking Timer
                        </span>
                        <p className="text-[11px] text-slate-500">
                          {isCancelled
                            ? "Timer stopped"
                            : isDraftOnly
                            ? "Starts once booking is received"
                            : isAdvancePaidOrBeyond
                            ? "Received → 10% Advance Paid"
                            : "Live · awaiting 10% advance"}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {units.map((u, idx) => (
                          <React.Fragment key={u.label}>
                            <div className="flex flex-col items-center bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 min-w-[46px] shadow-2xs">
                              <span className="text-lg font-bold font-mono tabular-nums leading-none text-[#000B3B]">
                                {u.val}
                              </span>
                              <span className="text-[9px] font-bold tracking-wider text-slate-400 mt-1">
                                {u.label}
                              </span>
                            </div>
                            {idx < units.length - 1 && (
                              <span className="text-slate-300 font-bold text-sm pb-3">:</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* 3 Timestamp Milestones */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      label: "Created",
                      value: formatDateTime(booking.created_at),
                      sub: formatSourceLabel(booking.source_page),
                      icon: Clock,
                      iconStyle: "bg-slate-100 text-slate-600",
                    },
                    {
                      label: "Cab Allocated",
                      value: allocatedEvent
                        ? formatDateTime(allocatedEvent.created_at)
                        : "Pending",
                      sub: booking.assignment?.vehicles?.registration_number ?? "Not allocated",
                      icon: Car,
                      iconStyle: "bg-orange-50 text-orange-600",
                    },
                    {
                      label: "Trip Completed",
                      value: completedEvent
                        ? formatDateTime(completedEvent.created_at)
                        : "Pending",
                      sub: isCompleted ? "Completed" : "Active",
                      icon: Flag,
                      iconStyle: isCompleted
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-slate-100 text-slate-500",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl bg-slate-50/70 border border-slate-200/80 p-3.5 hover:bg-white hover:border-slate-300 transition-colors flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-500">
                            {item.label}
                          </span>
                          <div className={`w-6 h-6 rounded-md flex items-center justify-center ${item.iconStyle}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                        </div>
                        <p className="text-xs font-bold text-slate-900 mt-2 tabular-nums truncate">
                          {item.value}
                        </p>
                        <p className="text-[10.5px] text-slate-400 mt-0.5 truncate">
                          {item.sub}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Next Step Guide with Bulb Icon */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center shrink-0">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-700 block">
                      Next Step Guide
                    </span>
                    <p className="text-xs font-medium text-slate-700 leading-snug">
                      {NEXT_STEP_GUIDE[booking.booking_status]}
                    </p>
                  </div>
                </div>
                {nextStep && !isCompleted && !isCancelled && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      patchBooking(
                        { booking_status: nextStep.key },
                        `Moved to ${nextStep.label}`
                      )
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shrink-0 transition-colors"
                  >
                    <span>Next: {nextStep.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FEC401]" />
                  </button>
                )}
              </div>
            </div>

            {/* Row 1: Route & Schedule + Partner, Cab & Driver side-by-side */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* 4. CUSTOMER DETAILS (EDITABLE) */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_6px_20px_-8px_rgba(15,23,42,0.08)] flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <User className="w-3.5 h-3.5" />
                      </span>
                      Customer Details
                    </h2>
                    {!isEditingCustomer ? (
                      <button
                        type="button"
                        onClick={() => setIsEditingCustomer(true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        Edit
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          syncForms(booking);
                          setIsEditingCustomer(false);
                        }}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {!isEditingCustomer ? (
                    <div className="space-y-2.5 text-xs flex-1 flex flex-col">
                      <div className="flex justify-between py-1.5 border-b border-slate-100">
                        <span className="text-slate-400">Name</span>
                        <span className="font-semibold text-slate-900">
                          {booking.customer_name || "Anonymous"}
                        </span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-100">
                        <span className="text-slate-400">Phone</span>
                        {booking.phone ? (
                          isSuperAdmin(adminRole) ? (
                            <a
                              href={`tel:${booking.phone}`}
                              className="font-semibold text-[#000B3B] inline-flex items-center gap-1 tabular-nums"
                            >
                              <Phone className="w-3 h-3" />
                              {booking.phone}
                            </a>
                          ) : (
                            <span className="font-semibold text-slate-600 inline-flex items-center gap-1 tabular-nums">
                              <Phone className="w-3 h-3 text-slate-400" />
                              {formatPhoneForRole(booking.phone, adminRole)}
                            </span>
                          )
                        ) : (
                          <span className="text-slate-400">Not provided</span>
                        )}
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-100">
                        <span className="text-slate-400">Email</span>
                        {booking.email ? (
                          isSuperAdmin(adminRole) ? (
                            <a
                              href={`mailto:${booking.email}`}
                              className="font-semibold text-slate-800 inline-flex items-center gap-1"
                            >
                              <Mail className="w-3 h-3 text-slate-400" />
                              {booking.email}
                            </a>
                          ) : (
                            <span className="font-semibold text-slate-600 inline-flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-400" />
                              {formatEmailForRole(booking.email, adminRole)}
                            </span>
                          )
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </div>
                      <div className="pt-1 flex-1 flex flex-col">
                        <span className="text-slate-400 block mb-1.5">Customer Notes</span>
                        <p className="text-slate-600 bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/70 flex-1 min-h-[84px] leading-relaxed">
                          {booking.notes || "No customer note provided."}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={customerForm.customer_name}
                          onChange={(e) =>
                            setCustomerForm((p) => ({ ...p, customer_name: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Phone
                        </label>
                        <input
                          type={isSuperAdmin(adminRole) ? "tel" : "password"}
                          value={customerForm.phone}
                          onChange={(e) => {
                            setCustomerVerifyStep(false);
                            setCustomerForm((p) => ({ ...p, phone: e.target.value }));
                          }}
                          placeholder={
                            !isSuperAdmin(adminRole) && booking.phone
                              ? `Leave blank to keep ${formatPhoneForRole(booking.phone, adminRole)}`
                              : ""
                          }
                          autoComplete="off"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                        />
                        {!isSuperAdmin(adminRole) && customerForm.phone && (
                          <p className="text-[10.5px] text-slate-400 mt-1 tabular-nums">
                            Masked preview: {formatPhoneForRole(customerForm.phone, adminRole)}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Email
                        </label>
                        <input
                          type={isSuperAdmin(adminRole) ? "email" : "password"}
                          value={customerForm.email}
                          onChange={(e) => {
                            setCustomerVerifyStep(false);
                            setCustomerForm((p) => ({ ...p, email: e.target.value }));
                          }}
                          placeholder={
                            !isSuperAdmin(adminRole) && booking.email
                              ? `Leave blank to keep ${formatEmailForRole(booking.email, adminRole)}`
                              : ""
                          }
                          autoComplete="off"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                        />
                        {!isSuperAdmin(adminRole) && customerForm.email && (
                          <p className="text-[10.5px] text-slate-400 mt-1">
                            Masked preview: {formatEmailForRole(customerForm.email, adminRole)}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Dispatch Notes
                        </label>
                        <textarea
                          rows={3}
                          value={customerForm.notes}
                          onChange={(e) => {
                            setCustomerVerifyStep(false);
                            setCustomerForm((p) => ({ ...p, notes: e.target.value }));
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                        />
                      </div>

                      {customerVerifyStep && (
                        <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs text-amber-900 space-y-1">
                          <p className="font-bold">Verify customer info before saving</p>
                          <p className="text-[11px] text-amber-800">
                            Name: {customerForm.customer_name || "—"} · Phone:{" "}
                            {customerForm.phone
                              ? formatPhoneForRole(customerForm.phone, adminRole)
                              : booking.phone
                              ? formatPhoneForRole(booking.phone, adminRole)
                              : "—"}{" "}
                            · Email:{" "}
                            {customerForm.email
                              ? formatEmailForRole(customerForm.email, adminRole)
                              : booking.email
                              ? formatEmailForRole(booking.email, adminRole)
                              : "—"}
                          </p>
                          <p className="text-[11px] text-amber-700">
                            Click Save again to override and save these changes.
                          </p>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => {
                            if (!customerVerifyStep) {
                              setCustomerVerifyStep(true);
                              return;
                            }
                            patchBooking(
                              {
                                customer_name: customerForm.customer_name,
                                phone: customerForm.phone,
                                email: customerForm.email,
                                notes: customerForm.notes,
                                edit_summary: "Customer details verified and updated",
                              },
                              "Customer details saved.",
                              () => {
                                setCustomerVerifyStep(false);
                                setIsEditingCustomer(false);
                              }
                            );
                          }}
                          className={`px-4 py-2 rounded-lg text-white text-xs font-semibold cursor-pointer disabled:opacity-60 ${
                            customerVerifyStep
                              ? "bg-amber-600 hover:bg-amber-700"
                              : "bg-[#000B3B] hover:bg-[#09185C]"
                          }`}
                        >
                          {saving
                            ? "Saving..."
                            : customerVerifyStep
                            ? "Confirm & Save (2/2)"
                            : "Save Customer"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

              {/* 2. PARTNER, CAB & DRIVER (EDITABLE) — Placed right beside Customer */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_6px_20px_-8px_rgba(15,23,42,0.08)] flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#000B3B]/8 text-[#000B3B] flex items-center justify-center">
                        <Building2 className="w-3.5 h-3.5" />
                      </span>
                      Fare, Cab &amp; Driver
                    </h2>
                    {booking.assignment?.vehicles && !isEditingAllocation ? (
                      <button
                        type="button"
                        onClick={() => setIsEditingAllocation(true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        Change
                      </button>
                    ) : isEditingAllocation && booking.assignment?.vehicles ? (
                      <button
                        type="button"
                        onClick={() => setIsEditingAllocation(false)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Cancel
                      </button>
                    ) : null}
                  </div>

                  {booking.assignment && (
                    <div className="rounded-xl bg-slate-50/70 border border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/70 text-xs">
                      <div className="p-3.5">
                        <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 block">Partner</span>
                        <p className="font-bold text-slate-900 mt-1">
                          {booking.assignment.partners?.name ?? "—"}
                        </p>
                        <p className="text-slate-500 tabular-nums mt-0.5">
                          {formatPhoneForRole(booking.assignment.partners?.phone, adminRole)}
                        </p>
                      </div>
                      <div className="p-3.5">
                        <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 block">Cab (RC)</span>
                        <p className="font-bold text-[#000B3B] mt-1 tabular-nums">
                          {booking.assignment.vehicles?.registration_number ?? "Pending"}
                        </p>
                        <p className="text-slate-500 mt-0.5">
                          {booking.assignment.vehicles?.category ?? booking.vehicle_category ?? ""}
                          {booking.assignment.vehicles?.model ? ` · ${booking.assignment.vehicles.model}` : ""}
                        </p>
                      </div>
                      <div className="p-3.5">
                        <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 block">Driver</span>
                        <p className="font-bold text-slate-900 mt-1">
                          {booking.assignment.drivers?.full_name ?? "Pending"}
                        </p>
                        {booking.assignment.drivers?.phone && (
                          isSuperAdmin(adminRole) ? (
                            <a
                              href={`tel:${booking.assignment.drivers.phone}`}
                              className="text-[#000B3B] hover:underline font-semibold tabular-nums mt-0.5 inline-block"
                            >
                              {booking.assignment.drivers.phone}
                            </a>
                          ) : (
                            <span className="text-slate-600 font-semibold tabular-nums mt-0.5 inline-block">
                              {formatPhoneForRole(booking.assignment.drivers.phone, adminRole)}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {isEditingAllocation && (
                    <div className="space-y-3 pt-1">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Select Partner
                          </label>
                          <select
                            value={selectedPartnerId}
                            onChange={(e) => {
                              setSelectedPartnerId(e.target.value);
                              setSelectedVehicleCode("");
                            }}
                            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs font-medium bg-white cursor-pointer"
                          >
                            <option value="">Select partner...</option>
                            {partners.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} ({p.city})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Select Fleet Cab (Optional)
                          </label>
                          <select
                            value={selectedVehicleCode}
                            onChange={(e) => {
                              const codeVal = e.target.value;
                              setSelectedVehicleCode(codeVal);
                              const match = fleet.find((f) => f.vehicle_code === codeVal);
                              if (match) {
                                setConfirmVehicleType(match.category || "Prime Sedan");
                                setConfirmRcNumber(match.registration_number || "");
                                setConfirmDriverName(match.driver_name || "");
                                setConfirmDriverPhone(
                                  isSuperAdmin(adminRole) ? match.driver_phone || "" : ""
                                );
                              }
                            }}
                            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs font-medium bg-white cursor-pointer"
                          >
                            <option value="">Select yellow-board cab...</option>
                            {cabsForPartner.map((v) => (
                              <option key={v.vehicle_code} value={v.vehicle_code}>
                                {v.registration_number} · {v.model} ({v.driver_name ?? "No driver"})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Type of Vehicle
                          </label>
                          <select
                            value={confirmVehicleType}
                            onChange={(e) => setConfirmVehicleType(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium bg-white"
                          >
                            <option value="Hatchback">Hatchback</option>
                            <option value="Prime Sedan">Prime Sedan</option>
                            <option value="Innova Crysta / SUV">Innova Crysta / SUV</option>
                            <option value="Tempo Traveller / Urbania">Tempo Traveller / Urbania</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Vehicle No. (RC)
                          </label>
                          <input
                            type="text"
                            value={confirmRcNumber}
                            onChange={(e) => setConfirmRcNumber(e.target.value.toUpperCase())}
                            placeholder="e.g. OD-02-CJ-1007"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium tabular-nums focus:outline-none focus:border-[#000B3B]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Driver Name
                          </label>
                          <input
                            type="text"
                            value={confirmDriverName}
                            onChange={(e) => setConfirmDriverName(e.target.value)}
                            placeholder="Driver full name"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Driver Phone
                          </label>
                          <input
                            type={isSuperAdmin(adminRole) ? "tel" : "password"}
                            value={confirmDriverPhone}
                            onChange={(e) => setConfirmDriverPhone(e.target.value)}
                            placeholder={
                              !isSuperAdmin(adminRole) && booking.assignment?.drivers?.phone
                                ? formatPhoneForRole(booking.assignment.drivers.phone, adminRole)
                                : "Driver phone number"
                            }
                            autoComplete="off"
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                          />
                          {!isSuperAdmin(adminRole) && confirmDriverPhone && (
                            <p className="text-[10.5px] text-slate-400 mt-1 tabular-nums">
                              Masked: {formatPhoneForRole(confirmDriverPhone, adminRole)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={saving || !selectedPartnerId}
                          onClick={() =>
                            patchBooking(
                              {
                                partner_id: selectedPartnerId,
                                vehicle_code: selectedVehicleCode || undefined,
                              },
                              selectedVehicleCode
                                ? `Cab ${selectedVehicleCode} assigned.`
                                : "Partner assigned."
                            )
                          }
                          className="px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          Save Draft Assignment
                        </button>

                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => setIsFinalVerifyOpen(true)}
                          className="px-4 py-2 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401]" />
                          Verify &amp; Confirm Cab Details
                        </button>
                      </div>
                    </div>
                  )}


                  <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
                        <Wallet className="w-3.5 h-3.5" />
                      </span>
                      Fare Breakdown
                    </h2>
                    {!isEditingFare ? (
                      <button
                        type="button"
                        onClick={() => setIsEditingFare(true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        Edit Fare
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsEditingFare(false)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Done
                      </button>
                    )}
                  </div>

                  {/* Clean Auto-Calculated Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#000B3B]/[0.03] border border-[#000B3B]/15 p-3.5">
                      <span className="text-[11px] font-semibold text-[#000B3B]/75 block">
                        {isAutoEstimated ? "Expected Fare" : "Total Fare"}
                      </span>
                      {totalFareNum > 0 ? (
                        <p className="text-xl font-bold text-[#000B3B] mt-1 tabular-nums tracking-tight">
                          ₹{totalFareNum.toLocaleString("en-IN")}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsEditingFare(true)}
                          className="text-xs font-semibold text-[#000B3B] hover:underline mt-1.5 inline-block cursor-pointer"
                        >
                          + Set fare
                        </button>
                      )}
                    </div>
                    <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-3.5">
                      <span className="text-[11px] font-medium text-slate-500 block">10% Advance</span>
                      <p className="text-xl font-bold text-slate-800 mt-1 tabular-nums tracking-tight">
                        {totalFareNum > 0 ? `₹${advance10.toLocaleString("en-IN")}` : "₹0"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-3.5">
                      <span className="text-[11px] font-medium text-slate-500 block">90% Balance</span>
                      <p className="text-xl font-bold text-slate-800 mt-1 tabular-nums tracking-tight">
                        {totalFareNum > 0 ? `₹${balance90.toLocaleString("en-IN")}` : "₹0"}
                      </p>
                    </div>
                  </div>

                  {isEditingFare && (
                    <div className="flex items-end gap-2 pt-1">
                      <div className="flex-1">
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Update Total Fare (₹)
                        </label>
                        <input
                          type="text"
                          value={fareInput}
                          onChange={(e) => setFareInput(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-bold tabular-nums focus:outline-none focus:border-[#000B3B]"
                        />
                      </div>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() =>
                          patchBooking(
                            {
                              estimated_fare: fareInput,
                              edit_summary: `Fare updated to ₹${fareInput}`,
                            },
                            "Fare updated.",
                            () => setIsEditingFare(false)
                          )
                        }
                        className="px-4 py-2.5 rounded-lg bg-[#000B3B] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                      >
                        Save Fare
                      </button>
                    </div>
                  )}

                  {!isCompleted && !isCancelled ? (
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Payment Method
                          </label>
                          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg">
                            {(["UPI", "Cash", "Online"] as const).map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setPaymentMode(m)}
                                className={`py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                                  paymentMode === m
                                    ? "bg-white text-slate-900 shadow-2xs"
                                    : "text-slate-500 hover:text-slate-800"
                                }`}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Completion Note
                          </label>
                          <input
                            type="text"
                            value={completionNote}
                            onChange={(e) => setCompletionNote(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() =>
                            patchBooking(
                              {
                                booking_status: "TRIP_COMPLETED",
                                estimated_fare: String(totalFareNum || ""),
                                completion_note: `${paymentMode}${completionNote ? ` · ${completionNote}` : ""}`,
                              },
                              `Trip ${code} marked Completed!`
                            )
                          }
                          className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Mark Trip Completed
                        </button>

                        {!isEditingAllocation && (
                          <button
                            type="button"
                            onClick={() => setIsFinalVerifyOpen(true)}
                            className="px-4 py-2.5 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401]" />
                            {isAiSensyReady
                              ? "Review AiSensy Verification"
                              : "Verify & Sync Ready (AiSensy)"}
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold inline-flex items-center gap-1.5 ${
                          isCompleted ? "text-emerald-700" : "text-rose-600"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {isCompleted
                          ? `Trip Completed (${formatDuration(getPickupStartIso(booking.travel_date, booking.travel_time), completedEvent?.created_at ?? null)})`
                          : "Booking Cancelled"}
                      </span>
                      <div className="flex items-center gap-2">
                        {!isEditingAllocation && (
                          <button
                            type="button"
                            onClick={() => setIsFinalVerifyOpen(true)}
                            className="px-3.5 py-2 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401]" />
                            {isAiSensyReady ? "Review Verification" : "Verify (AiSensy)"}
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() =>
                            patchBooking(
                              { booking_status: "CAB_ALLOCATED" },
                              `Booking ${code} reopened.`
                            )
                          }
                          className="text-xs font-semibold text-slate-500 hover:text-[#000B3B] cursor-pointer px-2"
                        >
                          Reopen
                        </button>
                      </div>
                    </div>
                  )}
                  </div>
                </div>

            </div>

            {/* Row 2: Notes & Dispatch Remarks + Route & Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Notes & Dispatch Remarks Section */}
                {(() => {
                  const supportNotes = booking.events
                    .filter((e) => e.action.startsWith("Support Note: "))
                    .slice()
                    .reverse();

                  return (
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/85 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03),0_6px_20px_-8px_rgba(15,23,42,0.08)] flex flex-col">
                      <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-[#000B3B]/8 text-[#000B3B] flex items-center justify-center">
                            <MessageSquare className="w-3.5 h-3.5" />
                          </span>
                          Notes &amp; Dispatch Remarks
                        </h2>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 tabular-nums">
                          {supportNotes.length}{" "}
                          {supportNotes.length === 1 ? "note" : "notes"}
                        </span>
                      </div>

                      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col">
                        {/* Support Team Notes Thread */}
                        {supportNotes.length === 0 ? (
                          <div className="rounded-xl bg-slate-50/70 border border-dashed border-slate-200 p-4 text-xs text-slate-400 italic">
                            No support or dispatch notes added yet.
                          </div>
                        ) : (
                          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 block">
                              Support &amp; Dispatch Notes
                            </span>
                            {supportNotes.map((ev) => {
                              const noteBody = ev.action.replace(/^Support Note:\s*/, "");
                              const isSuper = (ev.metadata?.role ?? ev.actor_role) === "super_admin";
                              return (
                                <div
                                  key={ev.id}
                                  className="rounded-xl bg-slate-50/80 border border-slate-200/75 p-3 space-y-1.5"
                                >
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <span
                                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                                        isSuper
                                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                          : "bg-sky-50 text-sky-700 border-sky-200"
                                      }`}
                                    >
                                      <ShieldCheck className="w-2.5 h-2.5" />
                                      {isSuper ? "Super Admin" : "Customer Service"}
                                    </span>
                                    <span className="text-[10.5px] text-slate-400 tabular-nums">
                                      {formatDateTime(ev.created_at)}
                                    </span>
                                  </div>
                                  <p className="text-xs font-medium text-slate-800 leading-relaxed whitespace-pre-wrap">
                                    {noteBody}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Add Support Note Composer */}
                        <div className="mt-auto pt-3 border-t border-slate-100 space-y-2.5">
                          <label className="block text-[11px] font-semibold text-slate-600">
                            Add Support / Dispatch Note
                          </label>
                          <textarea
                            rows={2}
                            value={dispatchNoteDraft}
                            onChange={(e) => setDispatchNoteDraft(e.target.value)}
                            placeholder="Write call summary, pickup instructions, toll/parking remark..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#000B3B] transition-colors resize-none"
                          />
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] text-slate-400">
                              Saved permanently as {getRoleLabel(adminRole)}
                            </span>
                            <button
                              type="button"
                              disabled={saving || !dispatchNoteDraft.trim()}
                              onClick={() =>
                                patchBooking(
                                  { support_note: dispatchNoteDraft.trim() },
                                  "Support note saved to DB.",
                                  () => setDispatchNoteDraft("")
                                )
                              }
                              className="px-4 py-2 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45 transition-colors"
                            >
                              <Send className="w-3.5 h-3.5 text-[#FEC401]" />
                              {saving ? "Saving..." : "Add Note"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

              {/* 1. ROUTE & SCHEDULE (EDITABLE) */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_6px_20px_-8px_rgba(15,23,42,0.08)] flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      Route &amp; Schedule
                    </h2>
                    {!isEditingRoute ? (
                      <button
                        type="button"
                        onClick={() => setIsEditingRoute(true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        Edit
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          syncForms(booking);
                          setIsEditingRoute(false);
                        }}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {!isEditingRoute ? (
                    <>
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col items-center pt-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          <span className="w-px h-8 bg-slate-200 my-1" />
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#000B3B]" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-3">
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                              Pickup
                            </span>
                            <p className="text-sm font-semibold text-slate-900">
                              {booking.pickup_location || "Not set"}
                            </p>
                          </div>
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                              Drop
                            </span>
                            <p className="text-sm font-semibold text-slate-900">
                              {booking.drop_location || "Not set"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs">
                        <div>
                          <span className="text-slate-400 block mb-0.5">Date</span>
                          <span className="font-semibold text-slate-800 inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            {formatScheduleDate(booking.travel_date)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block mb-0.5">Time</span>
                          <span className="font-semibold text-slate-800">
                            {formatScheduleTime(booking.travel_time)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block mb-0.5">Vehicle</span>
                          <span className="font-semibold text-slate-800">
                            {booking.vehicle_category || "—"}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block mb-0.5">Flight / Pax</span>
                          <span className="font-semibold text-slate-800 inline-flex items-center gap-1">
                            {booking.flight_number ? (
                              <>
                                <Plane className="w-3 h-3 text-slate-400" />
                                {booking.flight_number}
                              </>
                            ) : (
                              <>
                                <Users className="w-3 h-3 text-slate-400" />
                                {booking.passengers ?? "—"} pax
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Pickup Location
                          </label>
                          <input
                            type="text"
                            value={routeForm.pickup_location}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, pickup_location: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Drop Location
                          </label>
                          <input
                            type="text"
                            value={routeForm.drop_location}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, drop_location: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Date
                          </label>
                          <input
                            type="date"
                            value={routeForm.travel_date}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, travel_date: e.target.value }))
                            }
                            className="w-full px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Time
                          </label>
                          <input
                            type="time"
                            value={routeForm.travel_time}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, travel_time: e.target.value }))
                            }
                            className="w-full px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Passengers
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={routeForm.passengers}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, passengers: e.target.value }))
                            }
                            className="w-full px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Flight No
                          </label>
                          <input
                            type="text"
                            value={routeForm.flight_number}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, flight_number: e.target.value }))
                            }
                            className="w-full px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Trip Type
                          </label>
                          <select
                            value={routeForm.trip_type}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, trip_type: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium bg-white"
                          >
                            <option value="airport">Airport (BBI)</option>
                            <option value="local">Local City</option>
                            <option value="outstation">Outstation</option>
                            <option value="hourly">Hourly Rental</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Vehicle Category
                          </label>
                          <select
                            value={routeForm.vehicle_category}
                            onChange={(e) =>
                              setRouteForm((p) => ({ ...p, vehicle_category: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium bg-white"
                          >
                            <option value="Hatchback">Hatchback</option>
                            <option value="Prime Sedan">Prime Sedan</option>
                            <option value="Innova Crysta / SUV">Innova Crysta / SUV</option>
                            <option value="Tempo Traveller / Urbania">Tempo Traveller / Urbania</option>
                          </select>
                        </div>
                      </div>

                      {routeVerifyStep && (
                        <div className="rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900 space-y-1">
                          <p className="font-bold">
                            Verify route info before saving
                          </p>
                          <p className="text-[11px] text-amber-800">
                            {routeForm.pickup_location || "—"} →{" "}
                            {routeForm.drop_location || "—"} ·{" "}
                            {routeForm.travel_date || "No date"}{" "}
                            {routeForm.travel_time || ""} ·{" "}
                            {routeForm.vehicle_category}
                          </p>
                          <p className="text-[11px] text-amber-700">
                            Click Save again to override and save these changes.
                          </p>
                        </div>
                      )}

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => {
                            if (!routeVerifyStep) {
                              setRouteVerifyStep(true);
                              return;
                            }
                            patchBooking(
                              {
                                ...routeForm,
                                edit_summary: "Route & schedule verified and updated",
                              },
                              "Route & schedule saved.",
                              () => {
                                setRouteVerifyStep(false);
                                setIsEditingRoute(false);
                              }
                            );
                          }}
                          className={`px-4 py-2 rounded-lg text-white text-xs font-semibold cursor-pointer disabled:opacity-60 ${
                            routeVerifyStep
                              ? "bg-amber-600 hover:bg-amber-700"
                              : "bg-[#000B3B] hover:bg-[#09185C]"
                          }`}
                        >
                          {saving
                            ? "Saving..."
                            : routeVerifyStep
                            ? "Confirm & Save (2/2)"
                            : "Save Route & Schedule"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
            </div>

            {/* Activity Timeline */}
                {/* Activity Timeline */}
                <div className="bg-white rounded-2xl border border-slate-200/85 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03),0_6px_20px_-8px_rgba(15,23,42,0.08)] flex flex-col">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                        <Clock className="w-3.5 h-3.5" />
                      </span>
                      Activity Timeline
                    </h2>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 tabular-nums">
                      {booking.events.length}
                    </span>
                  </div>
                  <div className="p-5">
                    {booking.events.length === 0 ? (
                      <p className="text-xs text-slate-400">
                        No activity recorded yet.
                      </p>
                    ) : (
                      <div className="space-y-4 border-l border-slate-200 ml-2 pl-4 max-h-[300px] overflow-y-auto pr-1">
                        {[...booking.events].reverse().map((ev, i) => (
                          <div key={ev.id} className="relative">
                            <span
                              className={`w-2.5 h-2.5 rounded-full absolute -left-[21.5px] top-1 ring-4 ring-white ${
                                i === 0 ? "bg-[#000B3B]" : "bg-slate-300"
                              }`}
                            />
                            <p className="text-xs font-semibold text-slate-800 leading-snug">
                              {prettyEventAction(ev.action)}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                              {((ev.metadata?.role ?? ev.actor_role) || "admin")
                                .replaceAll("_", " ")
                                .replace(/\b\w/g, (c) => c.toUpperCase())}{" "}
                              · {formatDateTime(ev.created_at)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

            {/* Bottom Action Bar with Cancel Booking */}
            <div className="bg-white rounded-2xl border border-slate-200/85 px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]">
              <span className="text-xs text-slate-500">
                Need to cancel or reopen this booking? Changes are logged in the Activity Timeline.
              </span>
              {!isCancelled ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    patchBooking(
                      { booking_status: "CANCELLED" },
                      `Booking ${code} cancelled.`
                    )
                  }
                  className="px-4 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Cancel Booking
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    patchBooking(
                      { booking_status: "BOOKING_RECEIVED" },
                      `Booking ${code} reopened.`
                    )
                  }
                  className="px-4 py-2 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
                >
                  Reopen Booking
                </button>
              )}
            </div>
          </motion.div>
        )}
      </main>

      {/* Final Verification Prompt Modal (Ready to sync with AiSensy) */}
      {isFinalVerifyOpen && booking && (
        <div className="fixed inset-0 z-[10050] flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#000B3B] text-[#FEC401] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Final Verification Prompt
                  </h2>
                  <p className="text-xs text-slate-500">
                    Verify all details before saving &amp; marking ready for AiSensy sync.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFinalVerifyOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* 1. Journey Details */}
              <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#000B3B]">
                  1. Journey Details
                </p>
                <p><span className="text-slate-400">Pickup:</span> <strong className="text-slate-900">{booking.pickup_location || "—"}</strong></p>
                <p><span className="text-slate-400">Drop:</span> <strong className="text-slate-900">{booking.drop_location || "—"}</strong></p>
                <p><span className="text-slate-400">Date &amp; Time:</span> <strong className="text-slate-900">{formatScheduleDate(booking.travel_date)} · {formatScheduleTime(booking.travel_time)}</strong></p>
                <p><span className="text-slate-400">Trip Type:</span> <strong className="text-slate-900 capitalize">{booking.trip_type || "—"}</strong></p>
              </div>

              {/* 2. Customer Info */}
              <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#000B3B]">
                  2. Customer Info
                </p>
                <p><span className="text-slate-400">Name:</span> <strong className="text-slate-900">{booking.customer_name || "Anonymous"}</strong></p>
                <p><span className="text-slate-400">Phone:</span> <strong className="text-slate-900 tabular-nums">{booking.phone ? formatPhoneForRole(booking.phone, adminRole) : "—"}</strong></p>
                <p><span className="text-slate-400">Email:</span> <strong className="text-slate-900">{booking.email ? formatEmailForRole(booking.email, adminRole) : "—"}</strong></p>
                <p><span className="text-slate-400">Passengers:</span> <strong className="text-slate-900">{booking.passengers ?? "—"}</strong></p>
              </div>

              {/* 3. Cab & Driver Info */}
              <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#000B3B]">
                  3. Cab &amp; Driver Info
                </p>
                <p><span className="text-slate-400">Partner:</span> <strong className="text-slate-900">{selectedPartnerObj?.name ?? booking.assignment?.partners?.name ?? "—"}</strong></p>
                <p><span className="text-slate-400">Vehicle Type:</span> <strong className="text-slate-900">{confirmVehicleType || booking.vehicle_category || "—"}</strong></p>
                <p><span className="text-slate-400">Vehicle No. (RC):</span> <strong className="text-[#000B3B] tabular-nums">{confirmRcNumber || booking.assignment?.vehicles?.registration_number || "Pending"}</strong></p>
                <p><span className="text-slate-400">Driver:</span> <strong className="text-slate-900">{confirmDriverName || booking.assignment?.drivers?.full_name || "Pending"}</strong></p>
                <p><span className="text-slate-400">Driver Phone:</span> <strong className="text-slate-900 tabular-nums">{confirmDriverPhone ? formatPhoneForRole(confirmDriverPhone, adminRole) : booking.assignment?.drivers?.phone ? formatPhoneForRole(booking.assignment.drivers.phone, adminRole) : "—"}</strong></p>
              </div>

              {/* 4. Fare Info */}
              <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#000B3B]">
                  4. Fare Info
                </p>
                <p><span className="text-slate-400">{isAutoEstimated ? "Expected Fare" : "Total Fare"}:</span> <strong className="text-[#000B3B] tabular-nums">₹{totalFareNum.toLocaleString("en-IN")}</strong></p>
                <p><span className="text-slate-400">10% Advance:</span> <strong className="text-slate-900 tabular-nums">₹{advance10.toLocaleString("en-IN")}</strong></p>
                <p><span className="text-slate-400">90% Balance:</span> <strong className="text-slate-900 tabular-nums">₹{balance90.toLocaleString("en-IN")}</strong></p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsFinalVerifyOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Go Back &amp; Edit
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  patchBooking(
                    {
                      confirm_aisensy_ready: true,
                      partner_id: selectedPartnerId || undefined,
                      vehicle_code: selectedVehicleCode || undefined,
                      vehicle_category: confirmVehicleType || booking.vehicle_category || undefined,
                      rc_number: confirmRcNumber || undefined,
                      driver_name: confirmDriverName || undefined,
                      driver_phone: confirmDriverPhone || undefined,
                      estimated_fare: String(totalFareNum || ""),
                    },
                    "Verified & saved to DB — ready to sync with AiSensy.",
                    () => {
                      setIsFinalVerifyOpen(false);
                      setIsEditingAllocation(false);
                    }
                  )
                }
                className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <CheckCircle2 className="w-4 h-4" />
                {saving ? "Saving..." : "I Accept — Save & Ready for AiSensy"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
