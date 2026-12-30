"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileWarning,
  Headphones,
  Inbox,
  LayoutGrid,
  LogOut,
  MapPin,
  Menu,
  Phone,
  Plane,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  User,
  UserCheck,
  X,
} from "lucide-react";
import {
  ADMIN_AUTH_KEY,
  AdminRole,
  formatBookingCode,
  formatEmailForRole,
  formatPhoneForRole,
  getRoleLabel,
  getStoredAdminSession,
  isSuperAdmin,
} from "@/lib/adminRole";
import { FleetPanel, FleetRow } from "./FleetPanel";

export type StepStatus =
  | "INCOMPLETE_BOOKING"
  | "BOOKING_RECEIVED"
  | "PARTNER_ASSIGNED"
  | "CAB_ALLOCATED"
  | "DETAILS_PARTIALLY_SHARED"
  | "BOOKING_CONFIRMED"
  | "TRIP_COMPLETED"
  | "CANCELLED";

type ActiveTab = "bookings" | "incomplete" | "kanban" | "fleet";

interface PartnerOption {
  id: string;
  partner_code: string;
  name: string;
  contact_person: string;
  phone: string;
  city: string;
  is_active: boolean;
}

interface BookingEvent {
  id: string;
  action: string;
  actor_role: string;
  new_status: string;
  created_at: string;
}

interface LiveBooking {
  id: string;
  reference_code: string | null;
  draft_id: string;
  customer_name: string | null;
  phone: string | null;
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
  is_submitted: boolean;
  is_abandoned: boolean;
  follow_up_status: string | null;
  source_page: string | null;
  last_activity_at: string;
  assignment: {
    partner_id: string;
    vehicle_id: string | null;
    driver_id: string | null;
    partners?: { name: string; partner_code: string; phone: string } | null;
    vehicles?: {
      vehicle_code: string;
      registration_number: string;
      model: string;
    } | null;
    drivers?: { full_name: string; phone: string } | null;
  } | null;
  events: BookingEvent[];
}

interface ToastItem {
  id: string;
  title: string;
  subtitle: string;
}

interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  read: boolean;
  bookingId?: string;
}

const STEP_META: Record<
  StepStatus,
  {
    label: string;
    tag: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    dotColor: string;
    nextStatus?: StepStatus;
    nextLabel?: string;
  }
> = {
  INCOMPLETE_BOOKING: {
    label: "Incomplete",
    tag: "Incomplete",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    badgeBorder: "border-amber-200",
    dotColor: "bg-amber-500",
    nextStatus: "BOOKING_RECEIVED",
    nextLabel: "Convert",
  },
  BOOKING_RECEIVED: {
    label: "Received",
    tag: "Received",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-800",
    badgeBorder: "border-blue-200",
    dotColor: "bg-blue-600",
    nextStatus: "PARTNER_ASSIGNED",
    nextLabel: "Assign Partner",
  },
  PARTNER_ASSIGNED: {
    label: "Partner Assigned",
    tag: "Processing",
    badgeBg: "bg-purple-50",
    badgeText: "text-purple-800",
    badgeBorder: "border-purple-200",
    dotColor: "bg-purple-600",
    nextStatus: "CAB_ALLOCATED",
    nextLabel: "Allocate Cab",
  },
  CAB_ALLOCATED: {
    label: "Cab Allocated",
    tag: "Allocated",
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-800",
    badgeBorder: "border-orange-200",
    dotColor: "bg-orange-500",
    nextStatus: "DETAILS_PARTIALLY_SHARED",
    nextLabel: "Share Partial Data",
  },
  DETAILS_PARTIALLY_SHARED: {
    label: "P. Data Shared",
    tag: "P. Data Shared",
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-800",
    badgeBorder: "border-teal-200",
    dotColor: "bg-teal-600",
    nextStatus: "BOOKING_CONFIRMED",
    nextLabel: "10% Advance Paid",
  },
  BOOKING_CONFIRMED: {
    label: "10% Advance Paid",
    tag: "10% Advance Paid",
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-800",
    badgeBorder: "border-indigo-200",
    dotColor: "bg-indigo-600",
    nextStatus: "TRIP_COMPLETED",
    nextLabel: "Complete Trip",
  },
  TRIP_COMPLETED: {
    label: "Trip Completed",
    tag: "Completed",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    badgeBorder: "border-emerald-200",
    dotColor: "bg-emerald-500",
  },
  CANCELLED: {
    label: "Cancelled",
    tag: "Cancelled",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
    badgeBorder: "border-rose-200",
    dotColor: "bg-rose-500",
  },
};

export function AdminDashboard() {
  const router = useRouter();
  const [adminEmail, setAdminEmail] = useState("admin@cabjatra.com");
  const [adminRole, setAdminRole] = useState<AdminRole>("customer_service");
  const [activeTab, setActiveTab] = useState<ActiveTab>("bookings");
  const [connected, setConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<LiveBooking[]>([]);
  const [partners, setPartners] = useState<PartnerOption[]>([]);
  const [fleet, setFleet] = useState<FleetRow[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StepStatus | "all">("all");
  const [vehicleFilter, setVehicleFilter] = useState("all");
  const [periodFilter, setPeriodFilter] = useState<"all" | "today" | "week" | "month" | "upcoming" | "custom">("all");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");
  const [pickingEndDate, setPickingEndDate] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const customPopoverRef = useRef<HTMLDivElement | null>(null);
  const [tripTypeFilter, setTripTypeFilter] = useState("all");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [liveDate, setLiveDate] = useState("");
  const [liveClock, setLiveClock] = useState("");

  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [selectedPartnerId, setSelectedPartnerId] = useState("");
  const [selectedVehicleCode, setSelectedVehicleCode] = useState("");
  const [savingAction, setSavingAction] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newTripType, setNewTripType] = useState("airport");
  const [newPickup, setNewPickup] = useState("");
  const [newDrop, setNewDrop] = useState("");
  const [newPickupAddress, setNewPickupAddress] = useState("");
  const [newDropAddress, setNewDropAddress] = useState("");
  const [newScheduleDate, setNewScheduleDate] = useState(() =>
    new Date().toISOString().split("T")[0]
  );
  const [newScheduleTime, setNewScheduleTime] = useState("10:00");
  const [newVehicle, setNewVehicle] = useState("Prime Sedan");
  const [newAdults, setNewAdults] = useState("1");
  const [newChildren, setNewChildren] = useState("0");
  const [newLuggage, setNewLuggage] = useState("0");
  const [newFlightNo, setNewFlightNo] = useState("");
  const [newEstimatedFare, setNewEstimatedFare] = useState("");
  const [newNotes, setNewNotes] = useState("");

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifTab, setNotifTab] = useState<"all" | "unread">("all");
  const notifRef = useRef<HTMLDivElement | null>(null);

  const pushToast = useCallback(
    (title: string, subtitle: string, bookingId?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, subtitle }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
      setNotifications((prev) => [
        { id: `n-${id}`, title, subtitle, time: "Just now", read: false, bookingId },
        ...prev,
      ]);
    },
    []
  );

  const fetchData = useCallback(async (roleOverride?: AdminRole) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/bookings", {
        cache: "no-store",
      });
      if (res.status === 401) {
        try {
          localStorage.removeItem(ADMIN_AUTH_KEY);
        } catch {
          // ignore
        }
        router.replace("/admin/login");
        return;
      }
      const data = await res.json();
      setConnected(Boolean(data.connected));
      setConnectionError(data.error ?? data.message ?? null);
      setBookings(data.bookings ?? []);
      setPartners(data.partners ?? []);
      setFleet(data.fleet ?? []);
    } catch {
      setConnected(false);
      setConnectionError("Could not reach /api/admin/bookings.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const session = getStoredAdminSession();
    if (session?.email) setAdminEmail(session.email);
    const resolvedRole = session?.role ?? "customer_service";
    setAdminRole(resolvedRole);
    fetchData(resolvedRole);
  }, [fetchData]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveDate(
        now.toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      );
      setLiveClock(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (
        customPopoverRef.current &&
        !customPopoverRef.current.contains(event.target as Node)
      ) {
        setIsCustomOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const selectedBooking = useMemo(
    () => bookings.find((b) => b.id === selectedBookingId) ?? null,
    [bookings, selectedBookingId]
  );

  useEffect(() => {
    if (selectedBooking) {
      setSelectedPartnerId(selectedBooking.assignment?.partner_id ?? "");
      setSelectedVehicleCode(selectedBooking.assignment?.vehicles?.vehicle_code ?? "");
    }
  }, [selectedBooking]);

  const periodFilteredBookings = useMemo(() => {
    if (periodFilter === "all") return bookings;
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 7);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    return bookings.filter((b) => {
      const refDateStr = b.travel_date ?? b.last_activity_at?.slice(0, 10);
      if (!refDateStr) return false;
      const refDate = new Date(`${refDateStr}T00:00:00`);
      if (periodFilter === "today") return refDateStr === todayStr;
      if (periodFilter === "week") return refDate >= weekAgo;
      if (periodFilter === "month") return refDate >= monthStart;
      if (periodFilter === "upcoming") return refDateStr >= todayStr;
      if (periodFilter === "custom") {
        if (customStartDate && refDateStr < customStartDate) return false;
        if (customEndDate && refDateStr > customEndDate) return false;
        return true;
      }
      return true;
    });
  }, [bookings, periodFilter, customStartDate, customEndDate]);

  const counts = useMemo(() => {
    return {
      incomplete: periodFilteredBookings.filter((b) => b.booking_status === "INCOMPLETE_BOOKING").length,
      received: periodFilteredBookings.filter((b) => b.booking_status === "BOOKING_RECEIVED").length,
      partner: periodFilteredBookings.filter((b) => b.booking_status === "PARTNER_ASSIGNED").length,
      allocated: periodFilteredBookings.filter((b) => b.booking_status === "CAB_ALLOCATED").length,
      partial: periodFilteredBookings.filter((b) => b.booking_status === "DETAILS_PARTIALLY_SHARED").length,
      confirmed: periodFilteredBookings.filter((b) => b.booking_status === "BOOKING_CONFIRMED").length,
      completed: periodFilteredBookings.filter((b) => b.booking_status === "TRIP_COMPLETED").length,
    };
  }, [periodFilteredBookings]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const formatBookingDateTime = (dateRaw: string | null, timeRaw: string | null) => {
    if (!dateRaw && !timeRaw) return "Date not set";
    let dateLabel = "";
    if (dateRaw) {
      const d = new Date(`${dateRaw}T00:00:00`);
      dateLabel = Number.isNaN(d.getTime())
        ? dateRaw
        : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    }
    let timeLabel = "";
    if (timeRaw) {
      const [hStr, mStr] = timeRaw.split(":");
      let h = parseInt(hStr, 10);
      if (!Number.isNaN(h)) {
        const ampm = h >= 12 ? "PM" : "AM";
        h = h % 12 || 12;
        timeLabel = `${String(h).padStart(2, "0")}:${mStr ?? "00"} ${ampm}`;
      } else {
        timeLabel = timeRaw;
      }
    }
    return [dateLabel, timeLabel].filter(Boolean).join(" · ");
  };

  const hasActiveFilters =
    statusFilter !== "all" ||
    vehicleFilter !== "all" ||
    tripTypeFilter !== "all";

  const clearAllFilters = () => {
    setStatusFilter("all");
    setVehicleFilter("all");
    setTripTypeFilter("all");
  };

  const visibleBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return periodFilteredBookings.filter((b) => {
      if (activeTab === "incomplete" && b.booking_status !== "INCOMPLETE_BOOKING") {
        return false;
      }
      if (statusFilter !== "all" && b.booking_status !== statusFilter) {
        return false;
      }
      if (vehicleFilter !== "all" && (b.vehicle_category ?? "") !== vehicleFilter) {
        return false;
      }
      if (tripTypeFilter !== "all" && (b.trip_type ?? "").toLowerCase() !== tripTypeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        formatBookingCode(b.reference_code, b.draft_id).toLowerCase().includes(q) ||
        (b.reference_code ?? b.draft_id).toLowerCase().includes(q) ||
        (b.customer_name ?? "").toLowerCase().includes(q) ||
        (b.phone ?? "").toLowerCase().includes(q) ||
        (b.pickup_location ?? "").toLowerCase().includes(q) ||
        (b.drop_location ?? "").toLowerCase().includes(q) ||
        (b.assignment?.vehicles?.registration_number ?? "").toLowerCase().includes(q)
      );
    });
  }, [periodFilteredBookings, activeTab, statusFilter, vehicleFilter, tripTypeFilter, searchQuery]);

  const availableCabsForPartner = useMemo(() => {
    if (!selectedPartnerId) return fleet.slice(0, 20);
    const partnerObj = partners.find((p) => p.id === selectedPartnerId);
    if (!partnerObj) return fleet;
    return fleet.filter((f) => f.partner_code === partnerObj.partner_code);
  }, [fleet, partners, selectedPartnerId]);

  const handlePatchBooking = async (
    bookingId: string,
    payload: Record<string, any>,
    successTitle: string,
    successSubtitle: string
  ) => {
    setSavingAction(true);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Update failed");
      }
      await fetchData();
      pushToast(successTitle, successSubtitle, bookingId);
    } catch (err: any) {
      pushToast("Action failed", err?.message ?? "Please check Supabase setup.");
    } finally {
      setSavingAction(false);
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomerName.trim() || !newPhone.trim() || !newPickup.trim() || !newDrop.trim()) {
      pushToast("Missing required details", "Enter customer name, mobile number, pickup, and drop.");
      return;
    }
    setSavingAction(true);
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: newCustomerName.trim(),
          phone: newPhone.trim(),
          email: newEmail.trim() || undefined,
          trip_type: newTripType,
          pickup_location: newPickup.trim(),
          drop_location: newDrop.trim(),
          exact_pickup_address: newPickupAddress.trim() || undefined,
          exact_drop_address: newDropAddress.trim() || undefined,
          travel_date: newScheduleDate,
          travel_time: newScheduleTime,
          vehicle_category: newVehicle,
          adults: Number(newAdults) || 1,
          children: Number(newChildren) || 0,
          luggage: Number(newLuggage) || 0,
          flight_number: newFlightNo.trim() || undefined,
          estimated_fare: newEstimatedFare.trim() || undefined,
          notes: newNotes.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not create booking");

      await fetchData();
      pushToast(
        `Created ${data.booking.reference_code}`,
        `${newCustomerName.trim()} added to Booking Received`,
        data.booking.id
      );
      setNewCustomerName("");
      setNewPhone("");
      setNewEmail("");
      setNewPickup("");
      setNewDrop("");
      setNewPickupAddress("");
      setNewDropAddress("");
      setNewAdults("1");
      setNewChildren("0");
      setNewLuggage("0");
      setNewFlightNo("");
      setNewEstimatedFare("");
      setNewNotes("");
      setIsNewBookingOpen(false);
    } catch (err: any) {
      pushToast("Could not save booking", err?.message ?? "Check .env.local keys.");
    } finally {
      setSavingAction(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // ignore network errors
    }
    try {
      localStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // ignore
    }
    router.replace("/admin/login");
  };

  const navItems = [
    { id: "bookings" as ActiveTab, label: "Bookings", icon: Activity, badge: bookings.length },
    { id: "incomplete" as ActiveTab, label: "Incomplete", icon: FileWarning, badge: counts.incomplete, badgeAlert: counts.incomplete > 0 },
    { id: "kanban" as ActiveTab, label: "Dispatch Board", icon: LayoutGrid },
    { id: "fleet" as ActiveTab, label: "Fleet & Partners", icon: Car, badge: fleet.length || 100 },
  ];

  const pageTitleMap: Record<ActiveTab, string> = {
    bookings: "Bookings",
    incomplete: "Incomplete Bookings",
    kanban: "Dispatch Board",
    fleet: "Fleet & Partners",
  };

  const displayCode = (b: LiveBooking) =>
    formatBookingCode(b.reference_code, b.draft_id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex bg-[#F8F9FB] text-slate-900"
    >
      {/* Toasts */}
      <div className="fixed bottom-5 right-5 z-[10050] flex flex-col gap-2 max-w-xs w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-slate-900 text-white rounded-xl px-3.5 py-3 shadow-lg border border-slate-800 flex items-start gap-2.5"
          >
            <Bell className="w-4 h-4 text-[#FEC401] shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold truncate">{toast.title}</p>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{toast.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex shrink-0 flex-col justify-between bg-white border-r border-slate-200/80 py-4 sticky top-0 h-screen transition-all duration-200 ${
          isSidebarCollapsed ? "w-[74px] px-2.5" : "w-[232px] px-3.5"
        }`}
      >
        <div className="space-y-6">
          <div
            className={`flex items-center pt-1 ${
              isSidebarCollapsed ? "justify-center" : "justify-between px-1.5"
            }`}
          >
            {!isSidebarCollapsed && (
              <Image
                src="/images/Cabjatra@2x.webp"
                alt="CabJatra"
                width={112}
                height={35}
                priority
                className="h-8 w-auto object-contain rounded-lg"
              />
            )}
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed((prev) => !prev)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={isSidebarCollapsed ? item.label : undefined}
                  onClick={() => {
                    setActiveTab(item.id);
                    setStatusFilter("all");
                  }}
                  className={`w-full flex items-center rounded-lg text-[13px] transition-all cursor-pointer ${
                    isSidebarCollapsed ? "justify-center p-2.5 relative" : "justify-between px-3 py-2.5"
                  } ${
                    isActive
                      ? "bg-[#000B3B] text-white font-semibold shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#FEC401]" : "text-slate-400"}`} />
                    {!isSidebarCollapsed && <span>{item.label}</span>}
                  </span>
                  {!isSidebarCollapsed && item.badge !== undefined && (
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-md font-semibold tabular-nums ${
                        isActive
                          ? "bg-white/15 text-white"
                          : item.badgeAlert
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div
          className={`pt-3 border-t border-slate-100 flex items-center ${
            isSidebarCollapsed ? "flex-col gap-2" : "justify-between gap-2 px-1"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#000B3B] text-[#FEC401] flex items-center justify-center text-[11px] font-bold shrink-0">
              {isSuperAdmin(adminRole) ? "SA" : "CS"}
            </div>
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 truncate">
                  {getRoleLabel(adminRole)}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {formatEmailForRole(adminEmail, adminRole)}
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-[10040] flex lg:hidden bg-slate-900/40 backdrop-blur-[1px]">
          <div className="w-64 bg-white h-full p-4 flex flex-col justify-between shadow-xl border-r border-slate-200">
            <div className="space-y-6">
              <div className="flex items-center justify-between px-1">
                <Image src="/images/Cabjatra@2x.webp" alt="CabJatra" width={112} height={35} className="h-8 w-auto object-contain rounded-lg" />
                <button type="button" onClick={() => setIsMobileSidebarOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] cursor-pointer ${
                        isActive ? "bg-[#000B3B] text-white font-semibold" : "text-slate-600 hover:bg-slate-100 font-medium"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? "text-[#FEC401]" : "text-slate-400"}`} />
                        {item.label}
                      </span>
                      {item.badge !== undefined && (
                        <span className="text-[11px] px-1.5 py-0.5 rounded-md font-semibold tabular-nums bg-slate-100 text-slate-600">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            <button type="button" onClick={handleSignOut} className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer">
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
          <div className="flex-1" onClick={() => setIsMobileSidebarOpen(false)} />
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.03)] px-4 sm:px-7 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                  {pageTitleMap[activeTab]}
                </h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-medium text-slate-500">{liveDate || "Today"}</span>
                  {liveClock && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-700 tabular-nums">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {liveClock}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden md:block w-56 lg:w-64 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ID, name, cab, route..."
                  className="w-full pl-8 pr-7 h-9 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#000B3B] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => fetchData()}
                title="Refresh from Supabase"
                className="w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              </button>

              {/* Notification Bell */}
              <div ref={notifRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsNotifOpen((prev) => !prev)}
                  className="relative w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {isNotifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 mt-2.5 w-[340px] sm:w-[380px] bg-white rounded-2xl border border-slate-200 shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="px-4 pt-3.5 pb-2.5 border-b border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900">Notifications</span>
                          {unreadCount > 0 && (
                            <button
                              type="button"
                              onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                              className="text-[11px] font-semibold text-slate-500 hover:text-[#000B3B] cursor-pointer"
                            >
                              Mark all read
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          {(["all", "unread"] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setNotifTab(t)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize cursor-pointer ${
                                notifTab === t ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-100"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="max-h-72 overflow-y-auto p-2 space-y-1 bg-slate-50/40">
                        {(notifTab === "unread" ? notifications.filter((n) => !n.read) : notifications).length === 0 ? (
                          <div className="py-8 text-center text-xs text-slate-400">No notifications yet</div>
                        ) : (
                          (notifTab === "unread" ? notifications.filter((n) => !n.read) : notifications).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
                                if (item.bookingId) {
                                  router.push(`/admin/bookings/${item.bookingId}`);
                                }
                                setIsNotifOpen(false);
                              }}
                              className="w-full text-left p-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-[#000B3B]/30 flex items-start gap-2.5 cursor-pointer"
                            >
                              <Bell className="w-3.5 h-3.5 text-[#000B3B] mt-0.5 shrink-0" />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-slate-900 truncate">{item.title}</p>
                                <p className="text-[11px] text-slate-500 truncate">{item.subtitle}</p>
                              </div>
                            </button>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => setIsNewBookingOpen(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#000B3B] to-[#0B2270] hover:from-[#09185C] hover:to-[#0F2C8C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-[0_6px_16px_-6px_rgba(0,11,59,0.5)] transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Plus className="w-3.5 h-3.5 text-[#FEC401]" strokeWidth={2.5} />
                <span>New Booking</span>
              </button>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 space-y-4 max-w-[1440px] w-full mx-auto">
          {/* Connection Notice */}
          {!loading && !connected && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
              <span>
                <strong>Supabase connection error:</strong>{" "}
                {connectionError || "Unable to load live records."}
              </span>
              <button type="button" onClick={() => fetchData()} className="font-bold underline cursor-pointer">
                Retry
              </button>
            </div>
          )}

          {/* Period Filter Bar (controls KPI cards + table) + 7-Step KPI Strip */}
          {activeTab !== "fleet" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div ref={customPopoverRef} className="relative flex flex-wrap items-center gap-2">
                  {/* Refined Segmented Pill Bar */}
                  <div className="inline-flex flex-wrap items-center gap-0.5 bg-white border border-slate-200/90 p-1 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    {(
                      [
                        { id: "all", label: "All Time" },
                        { id: "today", label: "Today" },
                        { id: "week", label: "This Week" },
                        { id: "month", label: "This Month" },
                        { id: "upcoming", label: "Upcoming" },
                        { id: "custom", label: "Custom" },
                      ] as const
                    ).map((opt) => {
                      const isActive = periodFilter === opt.id;
                      const customShortLabel = (() => {
                        if (opt.id !== "custom" || (!customStartDate && !customEndDate)) {
                          return opt.label;
                        }
                        const fmt = (raw: string) => {
                          if (!raw) return "";
                          const d = new Date(`${raw}T00:00:00`);
                          return Number.isNaN(d.getTime())
                            ? raw
                            : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
                        };
                        if (customStartDate && customEndDate) {
                          return `${fmt(customStartDate)} – ${fmt(customEndDate)}`;
                        }
                        return customStartDate ? `From ${fmt(customStartDate)}` : `Until ${fmt(customEndDate)}`;
                      })();

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setPeriodFilter(opt.id);
                            if (opt.id === "custom") {
                              setIsCustomOpen((prev) => (periodFilter === "custom" ? !prev : true));
                            } else {
                              setIsCustomOpen(false);
                            }
                          }}
                          className={`px-3.5 py-1.5 rounded-xl text-xs transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                            isActive
                              ? "bg-[#000B3B] text-white font-bold shadow-[0_4px_12px_-4px_rgba(0,11,59,0.45)]"
                              : "text-slate-600 font-medium hover:text-[#000B3B] hover:bg-slate-100/80"
                          }`}
                        >
                          {opt.id === "custom" && (
                            <Calendar className={`w-3.5 h-3.5 ${isActive ? "text-[#FEC401]" : "text-slate-400"}`} />
                          )}
                          <span>{customShortLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Floating 2-Interval Dual Calendar Popover (ZERO layout shift) */}
                  <AnimatePresence>
                    {isCustomOpen &&
                      (() => {
                        const baseYear = calendarMonth.getFullYear();
                        const baseMonth = calendarMonth.getMonth();
                        const todayIso = new Date().toISOString().split("T")[0];

                        const formatPillDate = (raw: string, placeholder: string) => {
                          if (!raw) return placeholder;
                          const d = new Date(`${raw}T00:00:00`);
                          return Number.isNaN(d.getTime())
                            ? raw
                            : d.toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              });
                        };

                        const handleDayClick = (iso: string) => {
                          setPeriodFilter("custom");
                          if (!pickingEndDate || !customStartDate) {
                            setCustomStartDate(iso);
                            setCustomEndDate("");
                            setPickingEndDate(true);
                          } else {
                            if (iso < customStartDate) {
                              setCustomEndDate(customStartDate);
                              setCustomStartDate(iso);
                            } else {
                              setCustomEndDate(iso);
                            }
                            setPickingEndDate(false);
                          }
                        };

                        const buildMonthData = (offset: number) => {
                          const d = new Date(baseYear, baseMonth + offset, 1);
                          const yr = d.getFullYear();
                          const mo = d.getMonth();
                          const label = d.toLocaleDateString("en-IN", {
                            month: "long",
                            year: "numeric",
                          });
                          const firstDow = (new Date(yr, mo, 1).getDay() + 6) % 7;
                          const daysInMo = new Date(yr, mo + 1, 0).getDate();
                          const cells: (number | null)[] = [
                            ...Array.from({ length: firstDow }, () => null),
                            ...Array.from({ length: daysInMo }, (_, i) => i + 1),
                          ];
                          const toIso = (day: number) =>
                            `${yr}-${String(mo + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                          return { label, cells, toIso };
                        };

                        const months = [buildMonthData(0), buildMonthData(1)];

                        return (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.98 }}
                            transition={{ duration: 0.14, ease: "easeOut" }}
                            className="absolute top-full left-0 mt-2 z-40 w-[300px] sm:w-[560px] bg-white rounded-2xl border border-slate-200/90 shadow-[0_18px_44px_-12px_rgba(15,23,42,0.22)] overflow-hidden select-none"
                          >
                            {/* Top 2-Interval Bar (Start Date -> End Date) */}
                            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => setPickingEndDate(false)}
                                className={`flex-1 text-left px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                                  !pickingEndDate
                                    ? "bg-white border-[#000B3B] ring-2 ring-[#000B3B]/10"
                                    : "bg-white/70 border-slate-200 hover:border-slate-300"
                                }`}
                              >
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                  Start Date
                                </span>
                                <span
                                  className={`font-bold tabular-nums block mt-0.5 ${
                                    customStartDate ? "text-[#000B3B]" : "text-slate-400"
                                  }`}
                                >
                                  {formatPillDate(customStartDate, "Select start")}
                                </span>
                              </button>

                              <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

                              <button
                                type="button"
                                onClick={() => {
                                  if (customStartDate) setPickingEndDate(true);
                                }}
                                className={`flex-1 text-left px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                                  pickingEndDate
                                    ? "bg-white border-[#000B3B] ring-2 ring-[#000B3B]/10"
                                    : "bg-white/70 border-slate-200 hover:border-slate-300"
                                }`}
                              >
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                  End Date
                                </span>
                                <span
                                  className={`font-bold tabular-nums block mt-0.5 ${
                                    customEndDate ? "text-[#000B3B]" : "text-slate-400"
                                  }`}
                                >
                                  {formatPillDate(customEndDate, "Select end")}
                                </span>
                              </button>
                            </div>

                            {/* Side-by-Side 2-Month Calendars */}
                            <div className="p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:divide-x divide-slate-100">
                              {months.map((m, mIdx) => (
                                <div key={m.label} className={mIdx === 1 ? "hidden sm:block sm:pl-4" : ""}>
                                  <div className="flex items-center justify-between mb-2">
                                    {mIdx === 0 ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setCalendarMonth(new Date(baseYear, baseMonth - 1, 1))
                                        }
                                        className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
                                        aria-label="Previous month"
                                      >
                                        <ChevronLeft className="w-4 h-4" />
                                      </button>
                                    ) : (
                                      <span className="w-7" />
                                    )}

                                    <span className="text-xs font-bold text-slate-900">
                                      {m.label}
                                    </span>

                                    {mIdx === 1 ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setCalendarMonth(new Date(baseYear, baseMonth + 1, 1))
                                        }
                                        className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
                                        aria-label="Next month"
                                      >
                                        <ChevronRight className="w-4 h-4" />
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setCalendarMonth(new Date(baseYear, baseMonth + 1, 1))
                                        }
                                        className="sm:hidden w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
                                        aria-label="Next month"
                                      >
                                        <ChevronRight className="w-4 h-4" />
                                      </button>
                                    )}
                                    {mIdx === 0 && <span className="hidden sm:block w-7" />}
                                  </div>

                                  <div className="grid grid-cols-7 mb-1 text-center">
                                    {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                                      <span
                                        key={d}
                                        className="text-[10.5px] font-bold text-slate-400 py-1"
                                      >
                                        {d}
                                      </span>
                                    ))}
                                  </div>

                                  <div className="grid grid-cols-7 gap-y-1 text-center">
                                    {m.cells.map((day, idx) => {
                                      if (day === null) {
                                        return <div key={`empty-${idx}`} className="h-8" />;
                                      }
                                      const iso = m.toIso(day);
                                      const isStart = customStartDate === iso;
                                      const isEnd = customEndDate === iso;
                                      const isSelectedEdge = isStart || isEnd;
                                      const isInRange =
                                        Boolean(customStartDate && customEndDate) &&
                                        iso > customStartDate &&
                                        iso < customEndDate;
                                      const isToday = iso === todayIso;

                                      return (
                                        <button
                                          key={iso}
                                          type="button"
                                          onClick={() => handleDayClick(iso)}
                                          className={`h-8 w-full text-xs tabular-nums transition-colors cursor-pointer flex items-center justify-center ${
                                            isSelectedEdge
                                              ? "bg-[#000B3B] text-white font-bold rounded-lg shadow-2xs"
                                              : isInRange
                                              ? "bg-[#000B3B]/10 text-[#000B3B] font-semibold"
                                              : isToday
                                              ? "text-[#000B3B] font-bold ring-1 ring-[#000B3B]/30 rounded-lg hover:bg-slate-100"
                                              : "text-slate-700 font-medium rounded-lg hover:bg-slate-100"
                                          }`}
                                        >
                                          {day}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Compact Footer */}
                            <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setCustomStartDate("");
                                  setCustomEndDate("");
                                  setPickingEndDate(false);
                                  setPeriodFilter("all");
                                  setIsCustomOpen(false);
                                }}
                                className="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                              >
                                Clear
                              </button>
                              <button
                                type="button"
                                onClick={() => setIsCustomOpen(false)}
                                className="px-4 py-1.5 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-[11.5px] font-semibold cursor-pointer transition-colors"
                              >
                                Apply
                              </button>
                            </div>
                          </motion.div>
                        );
                      })()}
                  </AnimatePresence>
                </div>

                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs font-medium text-slate-500 tabular-nums shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>In view:</span>
                  <strong className="text-[#000B3B] font-extrabold">{periodFilteredBookings.length}</strong>
                  <span>{periodFilteredBookings.length === 1 ? "booking" : "bookings"}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
                {[
                  { key: "INCOMPLETE_BOOKING" as StepStatus, label: "Incomplete", sub: "Step 01", count: counts.incomplete, icon: FileWarning, bar: "bg-amber-500", ring: "ring-amber-500/20", style: "bg-amber-50 text-amber-600 border-amber-200/70" },
                  { key: "BOOKING_RECEIVED" as StepStatus, label: "Received", sub: "Step 02", count: counts.received, icon: Inbox, bar: "bg-blue-500", ring: "ring-blue-500/20", style: "bg-blue-50 text-blue-600 border-blue-200/70" },
                  { key: "PARTNER_ASSIGNED" as StepStatus, label: "Partner Assigned", sub: "Step 03", count: counts.partner, icon: Building2, bar: "bg-purple-500", ring: "ring-purple-500/20", style: "bg-purple-50 text-purple-600 border-purple-200/70" },
                  { key: "CAB_ALLOCATED" as StepStatus, label: "Cab Allocated", sub: "Step 04", count: counts.allocated, icon: Car, bar: "bg-orange-500", ring: "ring-orange-500/20", style: "bg-orange-50 text-orange-600 border-orange-200/70" },
                  { key: "DETAILS_PARTIALLY_SHARED" as StepStatus, label: "P. Data Shared", sub: "Step 05", count: counts.partial, icon: Share2, bar: "bg-teal-500", ring: "ring-teal-500/20", style: "bg-teal-50 text-teal-600 border-teal-200/70" },
                  { key: "BOOKING_CONFIRMED" as StepStatus, label: "10% Advance Paid", sub: "Step 06", count: counts.confirmed, icon: ShieldCheck, bar: "bg-indigo-500", ring: "ring-indigo-500/20", style: "bg-indigo-50 text-indigo-600 border-indigo-200/70" },
                  { key: "TRIP_COMPLETED" as StepStatus, label: "Completed", sub: "Step 07", count: counts.completed, icon: Check, bar: "bg-emerald-500", ring: "ring-emerald-500/20", style: "bg-emerald-50 text-emerald-600 border-emerald-200/70" },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  const selected = statusFilter === kpi.key;
                  return (
                    <button
                      key={kpi.key}
                      type="button"
                      onClick={() => setStatusFilter((prev) => (prev === kpi.key ? "all" : kpi.key))}
                      className={`group text-left rounded-2xl border px-3.5 py-3.5 transition-all duration-200 cursor-pointer bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_4px_14px_-6px_rgba(15,23,42,0.07)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(15,23,42,0.14)] ${
                        selected
                          ? "border-[#000B3B] ring-2 ring-[#000B3B]/15"
                          : "border-slate-200/85 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[11px] font-semibold text-slate-500 block truncate">{kpi.label}</span>
                          <span className="text-[26px] font-extrabold text-slate-900 tabular-nums mt-1.5 block leading-none tracking-tight">{kpi.count}</span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-2 block">{kpi.sub}</span>
                        </div>
                        <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${kpi.style}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB: FLEET & PARTNERS (100 Cabs) */}
          {activeTab === "fleet" && (
            <FleetPanel
              fleet={fleet}
              partnerCount={partners.length}
              connected={connected}
              adminRole={adminRole}
            />
          )}

          {/* TAB: BOOKINGS / INCOMPLETE TABLE */}
          {(activeTab === "bookings" || activeTab === "incomplete") && (
            <div className="bg-white rounded-2xl border border-slate-200/85 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_-14px_rgba(15,23,42,0.1)]">
              <div className="px-5 py-3.5 border-b border-slate-100 flex flex-col gap-2.5 bg-gradient-to-r from-slate-50/80 via-white to-slate-50/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeTab === "bookings" && (
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as StepStatus | "all")}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 cursor-pointer focus:outline-none focus:border-[#000B3B]"
                      >
                        <option value="all">All statuses</option>
                        <option value="INCOMPLETE_BOOKING">1. Incomplete</option>
                        <option value="BOOKING_RECEIVED">2. Received</option>
                        <option value="PARTNER_ASSIGNED">3. Partner Assigned</option>
                        <option value="CAB_ALLOCATED">4. Cab Allocated</option>
                        <option value="DETAILS_PARTIALLY_SHARED">5. P. Data Shared</option>
                        <option value="BOOKING_CONFIRMED">6. 10% Advance Paid</option>
                        <option value="TRIP_COMPLETED">7. Completed</option>
                      </select>
                    )}

                    <select
                      value={vehicleFilter}
                      onChange={(e) => setVehicleFilter(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 cursor-pointer focus:outline-none focus:border-[#000B3B]"
                    >
                      <option value="all">All vehicles</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Prime Sedan">Prime Sedan</option>
                      <option value="Innova Crysta / SUV">Innova Crysta / SUV</option>
                      <option value="Tempo Traveller / Urbania">Tempo Traveller / Urbania</option>
                    </select>

                    <select
                      value={tripTypeFilter}
                      onChange={(e) => setTripTypeFilter(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 cursor-pointer focus:outline-none focus:border-[#000B3B]"
                    >
                      <option value="all">All trip types</option>
                      <option value="airport">Airport (BBI)</option>
                      <option value="local">Local City</option>
                      <option value="outstation">Outstation</option>
                      <option value="hourly">Hourly Rental</option>
                    </select>

                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <X className="w-3 h-3" />
                        Clear filters
                      </button>
                    )}
                  </div>

                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100/90 border border-slate-200/70 px-2.5 py-1 rounded-full tabular-nums ml-auto">
                    {visibleBookings.length} of {bookings.length} records
                  </span>
                </div>

                {/* Mobile search fallback */}
                <div className="relative md:hidden">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ID, name, cab, route..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full table-fixed min-w-[780px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200/80 bg-slate-50/90 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-5 w-[18%] whitespace-nowrap">Booking</th>
                      <th className="py-3 px-4 w-[21%] whitespace-nowrap">Customer</th>
                      <th className="py-3 px-4 w-[31%] whitespace-nowrap">Route</th>
                      <th className="py-3 px-4 w-[17%] whitespace-nowrap">Cab</th>
                      <th className="py-3 px-5 w-[13%] text-right whitespace-nowrap">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/90 text-[13px]">
                    {loading ? (
                      <tr><td colSpan={5} className="py-12 text-center text-xs text-slate-400">Loading live data from Supabase...</td></tr>
                    ) : visibleBookings.length === 0 ? (
                      <tr><td colSpan={5} className="py-12 text-center text-xs text-slate-500">No records found.</td></tr>
                    ) : (
                      visibleBookings.map((b) => {
                        const meta = STEP_META[b.booking_status] ?? STEP_META.INCOMPLETE_BOOKING;
                        const displayName = b.customer_name || "Anonymous Visitor";
                        const initials = displayName
                          .split(" ")
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((p) => p[0]?.toUpperCase())
                          .join("") || "?";
                        return (
                          <tr
                            key={b.id}
                            onClick={() => router.push(`/admin/bookings/${b.id}`)}
                            className="group hover:bg-indigo-50/35 cursor-pointer transition-colors"
                          >
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#000B3B]/[0.05] border border-[#000B3B]/10 text-[11.5px] font-bold text-[#000B3B] tabular-nums group-hover:bg-[#000B3B] group-hover:text-white group-hover:border-[#000B3B] transition-colors">
                                {displayCode(b)}
                              </span>
                              <span className="text-[11px] text-slate-400 tabular-nums block mt-1">
                                {formatBookingDateTime(b.travel_date, b.travel_time)}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200/80 text-[#000B3B] text-[11px] font-bold flex items-center justify-center shrink-0">
                                  {initials}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-semibold text-slate-900 truncate">{displayName}</p>
                                  <p className="text-[11.5px] text-slate-500 tabular-nums">
                                    {b.phone ? formatPhoneForRole(b.phone, adminRole) : "No phone yet"}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 min-w-[240px] max-w-[300px]">
                              <p className="text-xs font-semibold text-slate-800 truncate">
                                {b.pickup_location || "—"} <span className="text-emerald-500 font-bold mx-0.5">→</span> {b.drop_location || "—"}
                              </p>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span className="text-[11px] text-slate-500 truncate">
                                  {b.vehicle_category || "Cab pending"}
                                </span>
                                {b.estimated_fare && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 text-[10.5px] font-bold text-[#000B3B] tabular-nums">
                                    ₹{Number(b.estimated_fare).toLocaleString("en-IN")}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              {b.assignment?.vehicles ? (
                                <div>
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-[#000B3B] tabular-nums shadow-2xs">
                                    {b.assignment.vehicles.registration_number}
                                  </span>
                                  <p className="text-[11px] text-slate-500 mt-1">{b.assignment.vehicles.model}</p>
                                </div>
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200/70 text-[11px] font-medium text-slate-500">
                                  Pending
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border shadow-2xs ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${meta.dotColor}`} />
                                {meta.tag}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: KANBAN DISPATCH BOARD (7 Steps) */}
          {activeTab === "kanban" && (
            <div className="overflow-x-auto pb-2">
              <div className="grid grid-flow-col auto-cols-[240px] gap-3 min-w-max">
              {(["INCOMPLETE_BOOKING", "BOOKING_RECEIVED", "PARTNER_ASSIGNED", "CAB_ALLOCATED", "DETAILS_PARTIALLY_SHARED", "BOOKING_CONFIRMED", "TRIP_COMPLETED"] as StepStatus[]).map((col) => {
                const meta = STEP_META[col];
                const items = periodFilteredBookings.filter((b) => b.booking_status === col);
                return (
                  <div key={col} className="bg-slate-100/75 rounded-xl border border-slate-200/75 p-3 space-y-2.5 min-h-[400px]">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${meta.dotColor}`} />
                        <h3 className="text-xs font-bold text-slate-700">{meta.label}</h3>
                      </div>
                      <span className="text-[11px] font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded-full tabular-nums">{items.length}</span>
                    </div>
                    <div className="space-y-2.5">
                      {items.map((b) => (
                        <div key={b.id} onClick={() => router.push(`/admin/bookings/${b.id}`)} className="bg-white rounded-xl border border-slate-200/85 p-3.5 hover:border-slate-300 cursor-pointer space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-[#000B3B] bg-slate-100 px-2 py-0.5 rounded tabular-nums">{displayCode(b)}</span>
                            <span className="text-[11px] font-bold text-slate-900 tabular-nums">{b.estimated_fare ? `₹${b.estimated_fare}` : "—"}</span>
                          </div>
                          <div>
                            <p className="text-[13px] font-bold text-slate-900">{b.customer_name || "Anonymous"}</p>
                            <p className="text-xs text-slate-500 mt-0.5 truncate">{b.pickup_location || "—"} → {b.drop_location || "—"}</p>
                          </div>
                          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                            <span className="truncate">{b.assignment?.partners?.name ?? "No partner"}</span>
                            <span className="font-semibold text-[#000B3B] tabular-nums">{b.assignment?.vehicles?.registration_number ?? ""}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Booking Modal */}
      {isNewBookingOpen && (
        <div className="fixed inset-0 z-[10030] flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">New Booking</h2>
                <p className="text-xs text-slate-500 mt-0.5">Saves directly to Supabase as Received.</p>
              </div>
              <button type="button" onClick={() => setIsNewBookingOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleCreateBooking} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Customer Name <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" required name="cj_new_booking_customer" autoComplete="off" value={newCustomerName} onChange={(e) => setNewCustomerName(e.target.value)} placeholder="Full name" className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      name="cj_new_booking_phone"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      autoComplete="off"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email (Optional)</label>
                  <input type="email" name="cj_new_booking_email" autoComplete="off" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="customer@email.com" className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pickup City / Area <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" required value={newPickup} onChange={(e) => setNewPickup(e.target.value)} placeholder="e.g. Bhubaneswar" className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Drop City / Area <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" required value={newDrop} onChange={(e) => setNewDrop(e.target.value)} placeholder="e.g. Puri" className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pickup Address</label>
                  <input
                    type="text"
                    value={newPickupAddress}
                    onChange={(e) => setNewPickupAddress(e.target.value)}
                    placeholder="House/Flat No., Street, Landmark"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Destination Address</label>
                  <input
                    type="text"
                    value={newDropAddress}
                    onChange={(e) => setNewDropAddress(e.target.value)}
                    placeholder="Hotel/Landmark, Street, Gate No."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Trip Type <span className="text-rose-500">*</span></label>
                  <select value={newTripType} onChange={(e) => setNewTripType(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium">
                    <option value="airport">Airport (BBI)</option>
                    <option value="local">Local City</option>
                    <option value="outstation">Outstation</option>
                    <option value="hourly">Hourly Rental</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle Category <span className="text-rose-500">*</span></label>
                  <select value={newVehicle} onChange={(e) => setNewVehicle(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium">
                    <option value="Hatchback">Hatchback</option>
                    <option value="Prime Sedan">Prime Sedan</option>
                    <option value="Innova Crysta / SUV">Innova Crysta / SUV</option>
                    <option value="Tempo Traveller / Urbania">Tempo Traveller / Urbania</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Date <span className="text-rose-500">*</span></label>
                  <input type="date" required value={newScheduleDate} onChange={(e) => setNewScheduleDate(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Time <span className="text-rose-500">*</span></label>
                  <input type="time" required value={newScheduleTime} onChange={(e) => setNewScheduleTime(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Adults</label>
                  <input type="number" min="1" value={newAdults} onChange={(e) => setNewAdults(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Children</label>
                  <input type="number" min="0" value={newChildren} onChange={(e) => setNewChildren(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Luggage</label>
                  <input type="number" min="0" value={newLuggage} onChange={(e) => setNewLuggage(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Flight No.</label>
                  <input type="text" value={newFlightNo} onChange={(e) => setNewFlightNo(e.target.value)} placeholder="e.g. 6E-204" className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Est. Fare (₹)</label>
                  <input type="number" min="0" value={newEstimatedFare} onChange={(e) => setNewEstimatedFare(e.target.value)} placeholder="e.g. 2500" className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Special Requests</label>
                <textarea rows={2} value={newNotes} onChange={(e) => setNewNotes(e.target.value)} placeholder="Any special instructions, landmark, baby seat, etc." className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#000B3B]" />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsNewBookingOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer">Cancel</button>
                <button type="submit" disabled={savingAction} className="px-5 py-2 rounded-lg bg-[#000B3B] text-white text-xs font-semibold cursor-pointer disabled:opacity-60">
                  {savingAction ? "Saving..." : "Create Booking"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Slide-Over Booking Drawer (Steps 01–04 Interactive Stepper) */}
      <AnimatePresence>
        {selectedBooking && (() => {
          const orderedSteps: StepStatus[] = [
            "INCOMPLETE_BOOKING",
            "BOOKING_RECEIVED",
            "PARTNER_ASSIGNED",
            "CAB_ALLOCATED",
          ];
          const currentIdx = orderedSteps.indexOf(selectedBooking.booking_status);
          const isCancelled = selectedBooking.booking_status === "CANCELLED";
          const prevStep = currentIdx > 0 ? orderedSteps[currentIdx - 1] : null;
          const nextStep =
            currentIdx >= 0 && currentIdx < orderedSteps.length - 1
              ? orderedSteps[currentIdx + 1]
              : null;

          const formatTimeShort = (raw: string | null) => {
            if (!raw) return "";
            const [hStr, mStr] = raw.split(":");
            let h = parseInt(hStr, 10);
            if (Number.isNaN(h)) return raw;
            const ampm = h >= 12 ? "PM" : "AM";
            h = h % 12 || 12;
            return `${String(h).padStart(2, "0")}:${mStr ?? "00"} ${ampm}`;
          };

          const formatDateShort = (raw: string | null) => {
            if (!raw) return "Date pending";
            const d = new Date(`${raw}T00:00:00`);
            if (Number.isNaN(d.getTime())) return raw;
            return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
          };

          const prettyAction = (text: string) =>
            text
              .replaceAll("INCOMPLETE_BOOKING", "Incomplete")
              .replaceAll("BOOKING_RECEIVED", "Received")
              .replaceAll("PARTNER_ASSIGNED", "Partner Assigned")
              .replaceAll("CAB_ALLOCATED", "Cab Allocated")
              .replaceAll("CANCELLED", "Cancelled");

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10020] flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
            >
              <div className="flex-1" onClick={() => setSelectedBookingId(null)} />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 360, damping: 36 }}
                className="w-full max-w-[460px] bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
              >
                {/* Sticky Header */}
                <div className="px-5 py-4 border-b border-slate-200/90 bg-white flex items-start justify-between gap-3 shrink-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const code = displayCode(selectedBooking);
                          navigator.clipboard?.writeText(code);
                          setCopiedId(code);
                          setTimeout(() => setCopiedId(null), 1500);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#000B3B] bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-md tabular-nums cursor-pointer transition-colors"
                      >
                        {displayCode(selectedBooking)}
                        {copiedId === displayCode(selectedBooking) ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-slate-400" />
                        )}
                      </button>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STEP_META[selectedBooking.booking_status].badgeBg} ${STEP_META[selectedBooking.booking_status].badgeText} ${STEP_META[selectedBooking.booking_status].badgeBorder}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${STEP_META[selectedBooking.booking_status].dotColor}`} />
                        {STEP_META[selectedBooking.booking_status].tag}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 mt-1.5 truncate">
                      {selectedBooking.customer_name || "Anonymous Visitor"}
                    </h2>
                    {selectedBooking.phone && (
                      isSuperAdmin(adminRole) ? (
                        <a
                          href={`tel:${selectedBooking.phone}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#000B3B] mt-0.5 tabular-nums transition-colors"
                        >
                          <Phone className="w-3 h-3" />
                          {selectedBooking.phone}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mt-0.5 tabular-nums">
                          <Phone className="w-3 h-3" />
                          {formatPhoneForRole(selectedBooking.phone, adminRole)}
                        </span>
                      )
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedBookingId(null)}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
                    aria-label="Close drawer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F8F9FB]">
                  {/* Simple Clean 4-Step Progress Bar */}
                  <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Booking Progress
                      </span>
                      <span className="text-[11px] font-semibold text-slate-700 tabular-nums">
                        {isCancelled ? "Cancelled" : `Step ${currentIdx + 1} / 4`}
                      </span>
                    </div>

                    {/* Thin solid progress track */}
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-[#000B3B] rounded-full transition-all duration-300"
                        style={{
                          width: isCancelled
                            ? "0%"
                            : `${Math.max(12, ((currentIdx + 1) / 4) * 100)}%`,
                        }}
                      />
                    </div>

                    {/* Clean segmented step selector */}
                    <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-lg">
                      {orderedSteps.map((st, idx) => {
                        const isDone = !isCancelled && currentIdx > idx;
                        const isCurrent = !isCancelled && currentIdx === idx;
                        const shortLabels = ["Incomplete", "Received", "Partner", "Cab"];
                        return (
                          <button
                            key={st}
                            type="button"
                            disabled={savingAction}
                            onClick={() =>
                              handlePatchBooking(
                                selectedBooking.id,
                                { booking_status: st },
                                `${displayCode(selectedBooking)} → ${STEP_META[st].label}`,
                                `Moved to Step 0${idx + 1}`
                              )
                            }
                            className={`py-1.5 px-1.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer disabled:opacity-60 truncate ${
                              isCurrent
                                ? "bg-[#000B3B] text-white shadow-xs"
                                : isDone
                                ? "bg-white text-slate-800 hover:bg-white/80"
                                : "text-slate-500 hover:text-slate-800"
                            }`}
                          >
                            {shortLabels[idx]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Trip Summary Card */}
                  <div className="bg-white rounded-xl border border-slate-200/90 p-4 space-y-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center pt-1 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        <span className="w-px h-6 bg-slate-200 my-1" />
                        <span className="w-2.5 h-2.5 rounded-xs bg-[#000B3B]" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-2.5">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                            Pickup
                          </span>
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            {selectedBooking.pickup_location || "Not entered"}
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                            Drop
                          </span>
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            {selectedBooking.drop_location || "Not entered"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 block">Schedule</span>
                        <p className="text-[11px] font-bold text-slate-800 mt-0.5 leading-snug">
                          {formatDateShort(selectedBooking.travel_date)}
                          {selectedBooking.travel_time && (
                            <span className="block font-medium text-slate-500">
                              {formatTimeShort(selectedBooking.travel_time)}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 block">Vehicle</span>
                        <p className="text-[11px] font-bold text-slate-800 mt-0.5 leading-snug truncate">
                          {selectedBooking.vehicle_category || "Pending"}
                        </p>
                        <span className="text-[10px] text-slate-500 capitalize">
                          {selectedBooking.trip_type || "—"}
                        </span>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 block">Est. Fare</span>
                        <p className="text-sm font-bold text-[#000B3B] mt-0.5 tabular-nums">
                          {selectedBooking.estimated_fare
                            ? `₹${selectedBooking.estimated_fare}`
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Partner & Cab Allocation Card */}
                  <div className="bg-white rounded-xl border border-slate-200/90 p-4 space-y-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#000B3B]" />
                        Partner &amp; Cab Allocation
                      </h3>
                      {selectedBooking.assignment?.vehicles && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          Assigned
                        </span>
                      )}
                    </div>

                    {/* Current Assignment Snapshot */}
                    {(selectedBooking.assignment?.partners ||
                      selectedBooking.assignment?.vehicles) && (
                      <div className="rounded-lg bg-[#000B3B]/[0.03] border border-[#000B3B]/10 p-3 space-y-1">
                        <p className="text-[11px] font-bold text-[#000B3B]">
                          {selectedBooking.assignment.partners?.name ?? "Partner"}
                        </p>
                        {selectedBooking.assignment.vehicles && (
                          <p className="text-[11px] text-slate-600 tabular-nums">
                            {selectedBooking.assignment.vehicles.registration_number} ·{" "}
                            {selectedBooking.assignment.vehicles.model}
                            {selectedBooking.assignment.drivers?.full_name
                              ? ` · ${selectedBooking.assignment.drivers.full_name}`
                              : ""}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Partner
                        </label>
                        <select
                          value={selectedPartnerId}
                          onChange={(e) => {
                            setSelectedPartnerId(e.target.value);
                            setSelectedVehicleCode("");
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium bg-slate-50/50 focus:bg-white focus:outline-none focus:border-[#000B3B] cursor-pointer"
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
                          Yellow-Board Cab &amp; Driver
                        </label>
                        <select
                          value={selectedVehicleCode}
                          onChange={(e) => setSelectedVehicleCode(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium bg-slate-50/50 focus:bg-white focus:outline-none focus:border-[#000B3B] cursor-pointer"
                        >
                          <option value="">Select cab...</option>
                          {availableCabsForPartner.map((v) => (
                            <option key={v.vehicle_code} value={v.vehicle_code}>
                              {v.registration_number} · {v.model} ({v.driver_name ?? "No driver"})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={savingAction || !selectedPartnerId}
                      onClick={() =>
                        handlePatchBooking(
                          selectedBooking.id,
                          {
                            partner_id: selectedPartnerId,
                            vehicle_code: selectedVehicleCode || undefined,
                          },
                          selectedVehicleCode
                            ? `Cab ${selectedVehicleCode} Allocated`
                            : "Partner Assigned",
                          selectedVehicleCode
                            ? "Partner, cab & driver saved in Supabase."
                            : "Booking moved to Partner Assigned."
                        )
                      }
                      className="w-full py-2.5 px-3 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 transition-colors"
                    >
                      {savingAction
                        ? "Saving..."
                        : selectedVehicleCode
                        ? "Save Cab & Driver Allocation"
                        : "Save Partner Assignment"}
                    </button>
                  </div>

                  {/* Activity Log */}
                  <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> Activity History
                    </h3>
                    {selectedBooking.events.length === 0 ? (
                      <p className="text-xs text-slate-400">No activity recorded yet.</p>
                    ) : (
                      <div className="space-y-3 border-l border-slate-200 ml-2 pl-4">
                        {[...selectedBooking.events].reverse().map((ev, i) => (
                          <div key={ev.id} className="relative">
                            <span
                              className={`w-2 h-2 rounded-full absolute -left-[20.5px] top-1.5 ${
                                i === 0 ? "bg-[#000B3B] ring-2 ring-[#FEC401]/40" : "bg-slate-300"
                              }`}
                            />
                            <p className="text-xs font-semibold text-slate-800">
                              {prettyAction(ev.action)}
                            </p>
                            <p className="text-[11px] text-slate-400 capitalize mt-0.5">
                              {ev.actor_role} ·{" "}
                              {new Date(ev.created_at).toLocaleTimeString("en-IN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Sticky Bottom Quick-Step Bar */}
                <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex items-center justify-end gap-2 shrink-0">

                  <div className="flex items-center gap-2">
                    {prevStep && !isCancelled && (
                      <button
                        type="button"
                        disabled={savingAction}
                        onClick={() =>
                          handlePatchBooking(
                            selectedBooking.id,
                            { booking_status: prevStep },
                            `${displayCode(selectedBooking)} → ${STEP_META[prevStep].label}`,
                            "Moved to previous step."
                          )
                        }
                        className="px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back
                      </button>
                    )}

                    {nextStep && !isCancelled && (
                      <button
                        type="button"
                        disabled={savingAction}
                        onClick={() =>
                          handlePatchBooking(
                            selectedBooking.id,
                            { booking_status: nextStep },
                            `${displayCode(selectedBooking)} → ${STEP_META[nextStep].label}`,
                            "Moved to next step."
                          )
                        }
                        className="px-3.5 py-2 rounded-lg bg-[#FEC401] hover:bg-[#eab500] text-[#000B3B] text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 shadow-xs"
                      >
                        {STEP_META[nextStep].label}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </motion.div>
  );
}
