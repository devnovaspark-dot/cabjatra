"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Plane,
  Compass,
  Clock,
  Calendar,
  Users,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  ArrowLeftRight,
  MessageSquare,
  Phone,
  User,
  Mail,
  Printer,
  Copy,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MapPin,
  Sparkles,
  Train,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { VEHICLE_FLEET } from "@/data/vehicles";
import { WhatsAppConsentCheckbox } from "@/components/common/WhatsAppConsentCheckbox";
import { BrandLogo } from "@/components/common/BrandLogo";
import { DateInputDMY, formatDateDMY } from "@/components/common/DateInputDMY";
import { TimeInputAMPM, formatTimeAMPM } from "@/components/common/TimeInputAMPM";
import { GlassCelebrationOrb } from "@/components/common/GlassCelebrationOrb";

function getFormattedDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

const CITY_OPTIONS = ["Bhubaneswar", "Kataka", "Puri"] as const;

const DESTINATION_OPTIONS = [
  "Puri (Jagannath Temple / Beach)",
  "Konark (Sun Temple / Marine Drive)",
  "Bhubaneswar (Local / BBI Airport)",
  "Kataka (Cuttack / High Court)",
  "Chilika Lake (Satapada)",
  "Dhauli & Khandagiri Caves",
  "Gopalpur-on-Sea",
] as const;

const HOURLY_PACKAGES = [
  { id: "4h", label: "4 Hours", sub: "40 km", basePrice: 1199 },
  { id: "8h", label: "8 Hours", sub: "80 km", basePrice: 1899 },
  { id: "12h", label: "12 Hours", sub: "120 km", basePrice: 2599 },
] as const;

const DAILY_PACKAGES = [
  { id: "1d", label: "1 Day", sub: "250 km", basePrice: 3250 },
  { id: "2d", label: "2 Days", sub: "500 km", basePrice: 6400 },
  { id: "3d", label: "3 Days", sub: "750 km", basePrice: 9450 },
] as const;

function CabBookingContent() {
  const searchParams = useSearchParams();

  // 1: Route & Schedule, 2: Choose Cab, 3: Contact & Confirm, 4: Confirmed
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [copiedRef, setCopiedRef] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);

  // Purpose & Route Fields
  const [serviceType, setServiceType] = useState<"hourly" | "daily" | "transfer" | "outstation">("hourly");
  const [hourlyId, setHourlyId] = useState<"4h" | "8h" | "12h">("8h");
  const [dailyId, setDailyId] = useState<"1d" | "2d" | "3d">("1d");
  const [transferMode, setTransferMode] = useState<"airport" | "railway">("airport");
  const [transferDirection, setTransferDirection] = useState<"pickup" | "drop">("pickup");
  const [tripWay, setTripWay] = useState<"oneway" | "round">("oneway");

  const [pickupCity, setPickupCity] = useState<string>("Bhubaneswar");
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropLocation, setDropLocation] = useState("Puri (Jagannath Temple / Beach)");
  const [dropAddress, setDropAddress] = useState("");
  const [isCustomDrop, setIsCustomDrop] = useState(false);
  const [flightNumber, setFlightNumber] = useState("");
  const [pickupDate, setPickupDate] = useState(() => getFormattedDateOffset(0));
  const [pickupTime, setPickupTime] = useState("09:00");

  // Selected Vehicle
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("sedan");

  // Passenger & Contact Details
  const [passengerName, setPassengerName] = useState("");
  const [passengerPhone, setPassengerPhone] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [passengerCount, setPassengerCount] = useState(0);
  const [luggageCount, setLuggageCount] = useState(0);
  const [specialRequests, setSpecialRequests] = useState("");

  // WhatsApp Consent (Pre-checked, required to proceed)
  const [whatsAppBookingConsent, setWhatsAppBookingConsent] = useState(true);
  const [whatsAppMarketingConsent, setWhatsAppMarketingConsent] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [bookingReference, setBookingReference] = useState("");
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [draftId, setDraftId] = useState<string>("");
  const latestDraftRef = useRef<Record<string, unknown> | null>(null);

  useEffect(() => {
    try {
      const storageKey = "cabjatra_booking_draft_id";
      const existing = localStorage.getItem(storageKey);
      if (existing && existing.length >= 10) {
        setDraftId(existing);
      } else {
        const fresh = crypto.randomUUID();
        localStorage.setItem(storageKey, fresh);
        setDraftId(fresh);
      }
    } catch {
      setDraftId(crypto.randomUUID());
    }
  }, []);

  useEffect(() => {
    const srv = searchParams.get("service");
    if (srv) {
      if (srv.startsWith("airport") || srv.startsWith("transfer")) {
        setServiceType("transfer");
        setTransferMode("airport");
      } else if (srv.startsWith("hourly") || srv.startsWith("local")) {
        setServiceType("hourly");
      } else if (srv.startsWith("daily")) {
        setServiceType("daily");
      } else if (srv.startsWith("outstation")) {
        setServiceType("outstation");
      }
    }
    const from = searchParams.get("from");
    if (from) setPickupCity(from);
    const to = searchParams.get("to");
    if (to) setDropLocation(to);
    const dateParam = searchParams.get("date");
    if (dateParam) setPickupDate(dateParam);
    const timeParam = searchParams.get("time");
    if (timeParam) setPickupTime(timeParam);
    const veh = searchParams.get("vehicle");
    if (veh && VEHICLE_FLEET.some((v) => v.id === veh)) {
      setSelectedVehicleId(veh);
    }
    const pkg = searchParams.get("pkg");
    if (pkg) {
      if (pkg.startsWith("4 Hours")) setHourlyId("4h");
      else if (pkg.startsWith("8 Hours")) setHourlyId("8h");
      else if (pkg.startsWith("12 Hours")) setHourlyId("12h");
      else if (pkg.startsWith("1 Day")) setDailyId("1d");
      else if (pkg.startsWith("2 Days")) setDailyId("2d");
      else if (pkg.startsWith("3 Days")) setDailyId("3d");
      else if (pkg.toLowerCase().includes("railway")) setTransferMode("railway");
      else if (pkg.toLowerCase().includes("airport")) setTransferMode("airport");
      else if (pkg === "Round-Trip") setTripWay("round");
      else if (pkg === "One-Way") setTripWay("oneway");
    }
    const stepParam = searchParams.get("step");
    if (stepParam === "2" || (srv && from && dateParam)) {
      setSlideDir("next");
      setCurrentStep(2);
    }
  }, [searchParams]);

  const handleCityChange = (newCity: string) => {
    setPickupCity(newCity);
    if (serviceType === "outstation" && dropLocation === newCity) {
      setDropLocation(newCity === "Puri" ? "Bhubaneswar" : "Puri");
    }
  };

  const handleSwapRoute = () => {
    const prevFrom = pickupCity;
    const prevTo = dropLocation;
    if (!prevTo.trim()) return;
    setIsCustomDrop(false);
    setPickupCity(prevTo);
    setDropLocation(prevFrom);
  };

  const allStep1PickupOptions = (CITY_OPTIONS as readonly string[]).includes(pickupCity)
    ? (CITY_OPTIONS as readonly string[])
    : [pickupCity, ...CITY_OPTIONS];
  const allStep1DropOptions = (DESTINATION_OPTIONS as readonly string[]).includes(dropLocation)
    ? (DESTINATION_OPTIONS as readonly string[])
    : dropLocation
      ? [dropLocation, ...DESTINATION_OPTIONS]
      : (DESTINATION_OPTIONS as readonly string[]);

  const goToStep = (target: number) => {
    setSlideDir(target >= currentStep ? "next" : "prev");
    setCurrentStep(target);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [currentStep]);

  const displayedVehicles =
    serviceType === "hourly"
      ? VEHICLE_FLEET.filter((v) => v.availableForHourly)
      : VEHICLE_FLEET;

  useEffect(() => {
    if (serviceType === "hourly" && !displayedVehicles.some((v) => v.id === selectedVehicleId)) {
      setSelectedVehicleId("sedan");
    }
  }, [serviceType, selectedVehicleId, displayedVehicles]);

  // Auto-select the best fitting cab if user increases passengers beyond current cab capacity
  useEffect(() => {
    const current = displayedVehicles.find((v) => v.id === selectedVehicleId);
    if (current && current.passengers < passengerCount) {
      const nextFit = displayedVehicles.find((v) => v.passengers >= passengerCount);
      if (nextFit) setSelectedVehicleId(nextFit.id);
    }
  }, [passengerCount, displayedVehicles, selectedVehicleId]);

  const recommendedVehicleId =
    passengerCount > 0
      ? displayedVehicles.find(
          (v) => v.passengers >= passengerCount && v.luggage >= luggageCount
        )?.id ??
        displayedVehicles.find((v) => v.passengers >= passengerCount)?.id ??
        displayedVehicles[displayedVehicles.length - 1]?.id
      : null;

  const selectedVehicle =
    displayedVehicles.find((v) => v.id === selectedVehicleId) ||
    displayedVehicles[1] ||
    displayedVehicles[0];

  const selectedHourly = HOURLY_PACKAGES.find((h) => h.id === hourlyId) || HOURLY_PACKAGES[1];
  const selectedDaily = DAILY_PACKAGES.find((d) => d.id === dailyId) || DAILY_PACKAGES[0];

  const getTripSummaryLabel = () => {
    if (serviceType === "hourly") return `${pickupCity}${dropLocation ? ` → ${dropLocation}` : ""} • ${selectedHourly.label} (${selectedHourly.sub})`;
    if (serviceType === "daily") return `${pickupCity}${dropLocation ? ` → ${dropLocation}` : ""} • ${selectedDaily.label} (${selectedDaily.sub})`;
    if (serviceType === "transfer") {
      const modeLabel = transferMode === "airport" ? "Airport" : "Railway Station";
      const dirLabel = transferDirection === "pickup" ? "Pickup" : "Drop";
      return `${pickupCity} ${modeLabel} ${dirLabel}${dropLocation ? ` → ${dropLocation}` : ""}`;
    }
    return `${pickupCity} → ${dropLocation} (${tripWay === "round" ? "Round-Trip" : "One-Way"})`;
  };

  const calculateEstimatedFare = (categoryOverride?: string) => {
    const categoryMultipliers: Record<string, number> = {
      Hatchback: 0.85,
      Sedan: 1.0,
      SUV: 1.35,
      "Large car": 1.55,
      "Mini bus": 2.3,
    };
    const targetCategory = categoryOverride || selectedVehicle.category;
    const mult = categoryMultipliers[targetCategory] || 1.0;

    let base = 1899;
    if (serviceType === "hourly") {
      base = Math.round(selectedHourly.basePrice * mult);
    } else if (serviceType === "daily") {
      base = Math.round(selectedDaily.basePrice * mult);
    } else if (serviceType === "transfer") {
      base = Math.round((transferMode === "airport" ? 650 : 500) * mult);
    } else {
      base = Math.round(1950 * mult);
      if (tripWay === "round") base = Math.round(base * 1.8);
    }

    const advance10 = Math.round(base * 0.1);
    const balance90 = base - advance10;
    return { total: base, advance: advance10, balance: balance90 };
  };

  const fares = calculateEstimatedFare();

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!pickupCity.trim()) errors.pickupCity = "Please select a city";
    if (serviceType === "outstation" && !dropLocation.trim()) {
      errors.dropLocation = "Please enter your destination";
    }
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    goToStep(2);
  };

  // Silent debounced autosave + sendBeacon exit flush for Incomplete Bookings (Step 01)
  useEffect(() => {
    if (!draftId || currentStep >= 4) {
      latestDraftRef.current = null;
      return;
    }

    const hasMeaningfulInput =
      currentStep >= 2 ||
      passengerName.trim().length > 0 ||
      passengerPhone.replace(/\D/g, "").length >= 6 ||
      pickupAddress.trim().length > 0 ||
      dropAddress.trim().length > 0;

    if (!hasMeaningfulInput) {
      latestDraftRef.current = null;
      return;
    }

    const combinedNotes = [
      pickupAddress.trim() ? `Pickup Address: ${pickupAddress.trim()}` : "",
      dropAddress.trim() ? `Drop Address: ${dropAddress.trim()}` : "",
      specialRequests.trim(),
    ]
      .filter(Boolean)
      .join(" | ");

    const payload = {
      draft_id: draftId,
      customer_name: passengerName,
      phone: passengerPhone,
      email: passengerEmail,
      pickup_location: pickupCity,
      drop_location: dropLocation,
      travel_date: pickupDate,
      travel_time: pickupTime,
      trip_type: serviceType,
      vehicle_category: selectedVehicle.category,
      passengers: passengerCount,
      flight_number: flightNumber,
      notes: combinedNotes,
      estimated_fare: calculateEstimatedFare().total,
    };

    latestDraftRef.current = payload;

    const timer = setTimeout(() => {
      fetch("/api/bookings/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }, 1500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    draftId,
    currentStep,
    passengerName,
    passengerPhone,
    passengerEmail,
    pickupCity,
    pickupAddress,
    dropLocation,
    dropAddress,
    pickupDate,
    pickupTime,
    serviceType,
    selectedVehicle.category,
    passengerCount,
    flightNumber,
    specialRequests,
  ]);

  // Guaranteed final save if user closes tab, switches apps, or locks phone
  useEffect(() => {
    const flushDraftWithBeacon = () => {
      const payload = latestDraftRef.current;
      if (!payload || typeof navigator === "undefined" || !navigator.sendBeacon) {
        return;
      }
      const blob = new Blob([JSON.stringify(payload)], {
        type: "application/json",
      });
      navigator.sendBeacon("/api/bookings/draft", blob);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushDraftWithBeacon();
      }
    };

    window.addEventListener("pagehide", flushDraftWithBeacon);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("pagehide", flushDraftWithBeacon);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!passengerName.trim() || passengerName.trim().length < 2) {
      errors.name = "Please enter your full name";
    }
    if (passengerPhone.replace(/\D/g, "").length < 10) {
      errors.phone = "Please enter a valid 10-digit WhatsApp mobile number";
    }
    if (!whatsAppBookingConsent) {
      setConsentError("Please check the WhatsApp consent box so we can send your driver & booking voucher.");
    } else {
      setConsentError("");
    }

    if (Object.keys(errors).length > 0 || !whatsAppBookingConsent) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmittingBooking(true);

    const combinedNotes = [
      pickupAddress.trim() ? `Pickup Address: ${pickupAddress.trim()}` : "",
      dropAddress.trim() ? `Drop Address: ${dropAddress.trim()}` : "",
      specialRequests.trim(),
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const res = await fetch("/api/bookings/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          draft_id: draftId || crypto.randomUUID(),
          customer_name: passengerName.trim(),
          phone: passengerPhone.trim(),
          email: passengerEmail.trim(),
          pickup_location: pickupCity,
          drop_location: dropLocation,
          travel_date: pickupDate,
          travel_time: pickupTime,
          trip_type: serviceType,
          vehicle_category: selectedVehicle.category,
          passengers: passengerCount,
          luggage: luggageCount,
          flight_number: flightNumber.trim(),
          notes: combinedNotes,
          estimated_fare: calculateEstimatedFare().total,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit booking. Please try again.");
      }

      const refCode = data.booking?.reference_code || `CJ-${Math.floor(10000 + Math.random() * 90000)}`;
      latestDraftRef.current = null;
      setBookingReference(refCode);
      try {
        localStorage.removeItem("cabjatra_booking_draft_id");
      } catch {
        // ignore
      }
      goToStep(4);
    } catch (err: any) {
      setFormErrors({
        submit: err?.message || "Could not save booking. Please try again.",
      });
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  const handleCopyRef = () => {
    if (!bookingReference) return;
    navigator.clipboard.writeText(bookingReference);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2200);
  };

  const todayStr = getFormattedDateOffset(0);
  const tomorrowStr = getFormattedDateOffset(1);
  const dayAfterStr = getFormattedDateOffset(2);

  const stepsMeta = [
    { num: 1, label: "City & Purpose" },
    { num: 2, label: "Choose Cab" },
    { num: 3, label: "Contact & Confirm" },
  ];

  const tripSummaryLabel = getTripSummaryLabel();

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#0F172A] overflow-hidden pb-14 sm:pb-20 print:min-h-0 print:pb-0 print:bg-white print:overflow-visible">
      {/* Top Header with Smiling Traveler & Cab Background */}
      <div className="relative overflow-hidden pt-24 sm:pt-26 pb-9 px-4 sm:px-6 lg:px-8 border-b border-[#FEC401]/30 print:hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/banner copy 2.webp"
            alt="Happy traveler enjoying a comfortable cab ride"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/75" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-[#FEC401]/40 text-[10.5px] font-bold text-[#FEC401] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Zero Surge • 100% Commercial Yellow-Board</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight drop-shadow-md">
            Book Your Cab in 3 Easy Steps
          </h1>
          <p className="text-xs sm:text-sm text-white/90 drop-shadow-sm">
            Nothing to pay right now — advance only after driver allocation.
          </p>
        </div>
      </div>

      {/* Centered Step-by-Step Container */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 -mt-6 relative z-10 print:mt-0 print:px-0 print:max-w-none">
        {/* Progress Bar (Steps 1–3) */}
        {currentStep <= 3 && (
          <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E2E8F0] shadow-md mb-5 print:hidden">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-6 right-6 top-4 h-1 bg-[#E2E8F0] rounded-full z-0" />
              <div
                className="absolute left-6 top-4 h-1 bg-gradient-to-r from-[#FEC401] to-[#000B3B] rounded-full z-0 transition-all duration-500 ease-out"
                style={{
                  width:
                    currentStep === 1
                      ? "0%"
                      : currentStep === 2
                      ? "calc(50% - 1.5rem)"
                      : "calc(100% - 3rem)",
                }}
              />

              {stepsMeta.map((st) => {
                const isDone = currentStep > st.num;
                const isActive = currentStep === st.num;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => {
                      if (st.num < currentStep) goToStep(st.num);
                    }}
                    disabled={st.num > currentStep}
                    className={`relative z-10 flex flex-col items-center gap-1.5 ${
                      st.num < currentStep ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300 ${
                        isDone
                          ? "bg-[#16A34A] text-white shadow-sm"
                          : isActive
                          ? "bg-[#000B3B] text-[#FEC401] ring-4 ring-[#FEC401]/35 scale-110 shadow-md"
                          : "bg-[#F1F5F9] text-[#64748B] border border-[#CBD5E1]"
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : st.num}
                    </div>
                    <span
                      className={`text-[10.5px] sm:text-xs font-bold ${
                        isActive ? "text-[#000B3B]" : isDone ? "text-[#16A34A]" : "text-[#64748B]"
                      }`}
                    >
                      {st.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 1: CITY, PURPOSE & SCHEDULE */}
        {currentStep === 1 && (
          <form
            key="step-1"
            onSubmit={handleStep1Next}
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] min-h-[560px] sm:min-h-[520px] flex flex-col justify-between gap-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            <div className="space-y-5">
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-display text-[#000B3B]">
                Select City &amp; Booking Purpose
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Choose your trip type, route &amp; pickup time.
              </p>
            </div>

            {/* 4 Purpose Options matching FRD */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "hourly", label: "Hire by Hour", icon: Clock },
                { id: "daily", label: "Hire by Day", icon: Calendar },
                { id: "transfer", label: "Transfers", icon: Plane },
                { id: "outstation", label: "Outstation", icon: Compass },
              ].map((item) => {
                const Icon = item.icon;
                const active = serviceType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setServiceType(item.id as typeof serviceType)}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? "bg-[#000B3B] text-white border-[#000B3B] shadow-sm"
                        : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:border-[#FEC401]"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? "text-[#FEC401]" : "text-[#64748B]"}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* City Dropdown + Dynamic Purpose Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* City Dropdown */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  Select City
                </label>
                <div className="relative">
                  <select
                    value={pickupCity}
                    onChange={(e) => handleCityChange(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-bold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401] appearance-none cursor-pointer"
                  >
                    {allStep1PickupOptions.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Dynamic Second Field Based on Purpose */}
              {serviceType === "hourly" && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Hire by the Hour
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {HOURLY_PACKAGES.map((pkg) => {
                      const active = hourlyId === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setHourlyId(pkg.id)}
                          className={`py-1.5 px-2 rounded-xl border text-center transition cursor-pointer ${
                            active
                              ? "bg-[#000B3B] text-white border-[#000B3B]"
                              : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:border-[#FEC401]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold leading-tight">{pkg.label}</span>
                          <span className={`block text-[9.5px] ${active ? "text-[#FEC401]" : "text-[#64748B]"}`}>
                            ({pkg.sub})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {serviceType === "daily" && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Hire by the Day
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {DAILY_PACKAGES.map((pkg) => {
                      const active = dailyId === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setDailyId(pkg.id)}
                          className={`py-1.5 px-2 rounded-xl border text-center transition cursor-pointer ${
                            active
                              ? "bg-[#000B3B] text-white border-[#000B3B]"
                              : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:border-[#FEC401]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold leading-tight">{pkg.label}</span>
                          <span className={`block text-[9.5px] ${active ? "text-[#FEC401]" : "text-[#64748B]"}`}>
                            ({pkg.sub})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {serviceType === "transfer" && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Transfer Type
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTransferMode("airport")}
                      className={`h-11 px-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        transferMode === "airport"
                          ? "bg-[#000B3B] text-white border-[#000B3B]"
                          : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]"
                      }`}
                    >
                      <Plane className="w-3.5 h-3.5 text-[#FEC401]" />
                      <span>Airport</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTransferMode("railway")}
                      className={`h-11 px-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        transferMode === "railway"
                          ? "bg-[#000B3B] text-white border-[#000B3B]"
                          : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]"
                      }`}
                    >
                      <Train className="w-3.5 h-3.5 text-[#FEC401]" />
                      <span>Railway Stn</span>
                    </button>
                  </div>
                </div>
              )}

              {serviceType === "outstation" && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Drop Destination
                  </label>
                  <div className="relative">
                    <select
                      value={isCustomDrop ? "__custom__" : dropLocation}
                      onChange={(e) => {
                        if (e.target.value === "__custom__") {
                          setIsCustomDrop(true);
                          setDropLocation("");
                        } else {
                          setIsCustomDrop(false);
                          setDropLocation(e.target.value);
                        }
                      }}
                      className="w-full h-11 pl-3.5 pr-9 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-bold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401] appearance-none cursor-pointer"
                    >
                      {allStep1DropOptions.map((dest) => (
                        <option key={dest} value={dest}>
                          {dest}
                        </option>
                      ))}
                      <option value="__custom__">Other / Custom Destination</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                  {isCustomDrop && (
                    <input
                      type="text"
                      value={dropLocation}
                      onChange={(e) => setDropLocation(e.target.value)}
                      placeholder="Enter custom destination"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                    />
                  )}
                  {formErrors.dropLocation && (
                    <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.dropLocation}</p>
                  )}
                </div>
              )}
            </div>

            {/* Outstation Trip Type Dropdown */}
            {serviceType === "outstation" && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  Trip Type
                </label>
                <div className="relative">
                  <select
                    value={tripWay}
                    onChange={(e) => setTripWay(e.target.value as "oneway" | "round")}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-bold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401] appearance-none cursor-pointer"
                  >
                    <option value="oneway">One-Way</option>
                    <option value="round">Round-Trip</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Pickup / Drop Toggle for Transfers */}
            {serviceType === "transfer" && (
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setTransferDirection("pickup")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    transferDirection === "pickup"
                      ? "bg-[#E0E7FF] text-[#000B3B] border-[#02146B]"
                      : "bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0]"
                  }`}
                >
                  Pickup from {transferMode === "airport" ? "Airport" : "Station"}
                </button>
                <button
                  type="button"
                  onClick={() => setTransferDirection("drop")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    transferDirection === "drop"
                      ? "bg-[#E0E7FF] text-[#000B3B] border-[#02146B]"
                      : "bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0]"
                  }`}
                >
                  Drop to {transferMode === "airport" ? "Airport" : "Station"}
                </button>
              </div>
            )}

            {/* Destination Dropdown (Always Visible when not already shown in Outstation col) */}
            {serviceType !== "outstation" && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider flex items-center justify-between gap-2">
                  <span>
                    {serviceType === "transfer"
                      ? transferDirection === "pickup"
                        ? "Drop Destination"
                        : "Pickup Area / Landmark"
                      : "Destination / Key Areas (Optional)"}
                  </span>
                  <button
                    type="button"
                    onClick={handleSwapRoute}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-[#FEC401] text-[#000B3B] border border-[#CBD5E1] hover:border-[#FEC401] text-[10px] font-bold transition cursor-pointer shadow-2xs"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Swap</span>
                  </button>
                </label>
                <div className="relative">
                  <select
                    value={isCustomDrop ? "__custom__" : dropLocation}
                    onChange={(e) => {
                      if (e.target.value === "__custom__") {
                        setIsCustomDrop(true);
                        setDropLocation("");
                      } else {
                        setIsCustomDrop(false);
                        setDropLocation(e.target.value);
                      }
                    }}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-bold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401] appearance-none cursor-pointer"
                  >
                    {allStep1DropOptions.map((dest) => (
                      <option key={dest} value={dest}>
                        {dest}
                      </option>
                    ))}
                    <option value="__custom__">Other / Custom Location</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-3.5 pointer-events-none" />
                </div>
                {isCustomDrop && (
                  <input
                    type="text"
                    value={dropLocation}
                    onChange={(e) => setDropLocation(e.target.value)}
                    placeholder="Enter hotel, sector, or landmark"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                  />
                )}
              </div>
            )}

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider flex items-center justify-between">
                  <span>Pickup Date</span>
                  <span className="flex gap-1">
                    {[
                      { label: "Today", val: todayStr },
                      { label: "Tomorrow", val: tomorrowStr },
                      { label: "+2 Days", val: dayAfterStr },
                    ].map((d) => (
                      <button
                        key={d.label}
                        type="button"
                        onClick={() => setPickupDate(d.val)}
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold transition cursor-pointer ${
                          pickupDate === d.val ? "bg-[#000B3B] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </span>
                </label>
                <DateInputDMY
                  value={pickupDate}
                  onChange={setPickupDate}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FEC401]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider flex items-center justify-between">
                  <span>Pickup Time</span>
                  <span className="flex gap-1">
                    {[
                      { label: "6 AM", val: "06:00" },
                      { label: "9 AM", val: "09:00" },
                      { label: "2 PM", val: "14:00" },
                      { label: "6 PM", val: "18:00" },
                    ].map((t) => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => setPickupTime(t.val)}
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold transition cursor-pointer ${
                          pickupTime === t.val ? "bg-[#000B3B] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </span>
                </label>
                <TimeInputAMPM
                  value={pickupTime}
                  onChange={setPickupTime}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                />
              </div>
            </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#FEC401] hover:bg-[#eab308] text-[#000B3B] font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition-colors cursor-pointer"
              >
                <span>Continue to Choose Cab</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: CHOOSE CAB */}
        {currentStep === 2 && (
          <div
            key="step-2"
            className={`bg-white rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-3.5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            <div className="space-y-3">
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-bold font-display text-[#000B3B]">
                  Select Your Commercial Cab
                </h2>
                <p className="text-xs text-[#64748B] flex items-center flex-wrap gap-1.5 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#02146B] shrink-0" />
                  <span>{tripSummaryLabel} • {formatDateDMY(pickupDate)}</span>
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="text-[11px] font-bold text-[#02146B] underline hover:text-[#000B3B] cursor-pointer"
                  >
                    Change
                  </button>
                </p>
              </div>

              {/* Highlighted Passengers & Luggage Selector Bar */}
              <div
                className={`rounded-2xl border-2 p-3 sm:p-3.5 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 ${
                  formErrors.passengers
                    ? "bg-rose-50/70 border-rose-400"
                    : passengerCount === 0
                      ? "bg-amber-50/80 border-[#FEC401] shadow-[0_4px_16px_-6px_rgba(254,196,1,0.45)]"
                      : "bg-[#F8FAFC] border-[#000B3B]/15"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#000B3B] text-[#FEC401] flex items-center justify-center shrink-0">
                    <Users className="w-3.5 h-3.5" />
                  </span>
                  <div className="leading-tight">
                    <span className="text-xs font-extrabold text-[#000B3B] block">
                      Select Passengers &amp; Luggage
                    </span>
                    <span className={`text-[10.5px] font-semibold block ${formErrors.passengers ? "text-rose-600" : "text-[#64748B]"}`}>
                      {formErrors.passengers || "Tap + to choose travellers & bags"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] text-xs font-bold shadow-2xs">
                    <Users className="w-3.5 h-3.5 text-[#02146B]" />
                    <button
                      type="button"
                      aria-label="Decrease passengers"
                      onClick={() => setPassengerCount(Math.max(0, passengerCount - 1))}
                      className="w-6 h-6 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#000B3B] font-extrabold cursor-pointer flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="min-w-[44px] text-center tabular-nums text-[#000B3B]">
                      {passengerCount} Pax
                    </span>
                    <button
                      type="button"
                      aria-label="Increase passengers"
                      onClick={() => {
                        setPassengerCount(Math.min(17, passengerCount + 1));
                        if (formErrors.passengers) {
                          setFormErrors((prev) => ({ ...prev, passengers: "" }));
                        }
                      }}
                      className="w-6 h-6 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-[#FEC401] font-extrabold cursor-pointer flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] text-xs font-bold shadow-2xs">
                    <Briefcase className="w-3.5 h-3.5 text-[#02146B]" />
                    <button
                      type="button"
                      aria-label="Decrease bags"
                      onClick={() => setLuggageCount(Math.max(0, luggageCount - 1))}
                      className="w-6 h-6 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#000B3B] font-extrabold cursor-pointer flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="min-w-[50px] text-center tabular-nums text-[#000B3B]">
                      {luggageCount} Bags
                    </span>
                    <button
                      type="button"
                      aria-label="Increase bags"
                      onClick={() => setLuggageCount(Math.min(15, luggageCount + 1))}
                      className="w-6 h-6 rounded-lg bg-[#000B3B] hover:bg-[#09185C] text-[#FEC401] font-extrabold cursor-pointer flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {displayedVehicles.map((v) => {
                const isSelected = selectedVehicleId === v.id;
                const isRecommended = v.id === recommendedVehicleId;
                const tooSmall = v.passengers < passengerCount;
                return (
                  <button
                    key={v.id}
                    type="button"
                    disabled={tooSmall}
                    onClick={() => setSelectedVehicleId(v.id)}
                    className={`w-full p-2.5 sm:p-3 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                      tooSmall
                        ? "border-[#E2E8F0] bg-slate-50/70 opacity-55 cursor-not-allowed"
                        : isSelected
                          ? "border-[#000B3B] bg-[#FAF9F5] ring-2 ring-[#FEC401] shadow-sm cursor-pointer"
                          : "border-[#E2E8F0] bg-white hover:border-[#FEC401]/70 cursor-pointer"
                    }`}
                  >
                    <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-[#F1F5F9] shrink-0">
                      <Image src={v.image} alt={v.name} fill className="object-contain p-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-[#0F172A] truncate">{v.name}</span>
                        {isRecommended && !tooSmall && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEC401]/25 text-[#000B3B] text-[9.5px] font-extrabold uppercase tracking-wide">
                            <Sparkles className="w-2.5 h-2.5" />
                            Best Fit
                          </span>
                        )}
                        {tooSmall && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[9.5px] font-bold">
                            Max {v.passengers} seats
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#64748B] truncate">{v.models}</p>
                      <div className="flex items-center gap-3 mt-1 text-[10.5px] font-semibold text-[#475569]">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-[#02146B]" /> {v.passengers} Seats
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-[#02146B]" /> {v.luggage} Bags
                        </span>
                        <span className="text-[#16A34A]">Chilled AC</span>
                      </div>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isSelected
                          ? "bg-[#000B3B] text-[#FEC401] shadow-sm"
                          : "border-2 border-[#CBD5E1] bg-white"
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="px-5 py-3.5 rounded-2xl border border-[#CBD5E1] text-[#0F172A] font-bold text-xs inline-flex items-center gap-1.5 hover:bg-[#FAF9F5] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (passengerCount < 1) {
                    setFormErrors((prev) => ({
                      ...prev,
                      passengers: "Please select at least 1 passenger to continue.",
                    }));
                    return;
                  }
                  setFormErrors((prev) => ({ ...prev, passengers: "" }));
                  goToStep(3);
                }}
                className="flex-1 py-3.5 rounded-2xl bg-[#FEC401] hover:bg-[#eab308] text-[#000B3B] font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition-colors cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT & CONFIRM */}
        {currentStep === 3 && (
          <form
            key="step-3"
            onSubmit={handleSubmitBooking}
            className={`bg-white rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-4 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            {/* Clean Inline Trip Summary Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#000B3B] to-[#0B2270] text-white flex items-start sm:items-center justify-between gap-3 text-xs shadow-sm">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FEC401]/20 text-[#FEC401] text-[10px] font-extrabold uppercase tracking-wider">
                    {selectedVehicle.name} • {passengerCount} Pax
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/80 font-medium">
                    <Calendar className="w-3 h-3 text-[#FEC401]" />
                    {formatDateDMY(pickupDate)} · {formatTimeAMPM(pickupTime)}
                  </span>
                </div>
                <strong className="text-sm sm:text-[15px] font-bold block leading-snug text-white">
                  {tripSummaryLabel}
                </strong>
              </div>
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="shrink-0 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-bold text-white hover:text-[#FEC401] transition cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm sm:text-base font-bold text-[#0F172A]">
                Passenger &amp; Contact Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      autoComplete="name"
                      value={passengerName}
                      onChange={(e) => {
                        setPassengerName(e.target.value);
                        if (formErrors.name) {
                          setFormErrors((prev) => ({ ...prev, name: "" }));
                        }
                      }}
                      placeholder="Enter your full name"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition"
                    />
                  </div>
                  {formErrors.name && (
                    <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.name}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    WhatsApp Mobile *
                  </label>
                  <div className="flex items-center h-11 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FEC401] focus-within:border-[#FEC401] transition overflow-hidden">
                    <span className="px-3 h-full flex items-center text-xs font-bold text-[#001162] bg-[#F1F5F9] border-r border-[#CBD5E1] shrink-0">
                      +91
                    </span>
                    <input
                      type="tel"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      maxLength={10}
                      value={passengerPhone}
                      onChange={(e) => {
                        setPassengerPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                        if (formErrors.phone) {
                          setFormErrors((prev) => ({ ...prev, phone: "" }));
                        }
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full h-full px-3 bg-transparent text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
                    />
                  </div>
                  {formErrors.phone && (
                    <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.phone}</p>
                  )}
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={passengerEmail}
                      onChange={(e) => setPassengerEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Trip Details */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                Trip Details
              </p>
              <div className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  placeholder="Pickup address / landmark"
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition"
                />
                <input
                  type="text"
                  value={dropAddress}
                  onChange={(e) => setDropAddress(e.target.value)}
                  placeholder="Drop address / landmark"
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition"
                />
                {serviceType === "transfer" ? (
                  <input
                    type="text"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    placeholder="Flight / Train No."
                    className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition"
                  />
                ) : (
                  <input
                    type="text"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Notes for driver"
                    className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition"
                  />
                )}
                {serviceType === "transfer" && (
                  <input
                    type="text"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Special notes for driver"
                    className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#FEC401] focus:border-[#FEC401] transition sm:col-span-3"
                  />
                )}
              </div>
            </div>

            <WhatsAppConsentCheckbox
              bookingConsent={whatsAppBookingConsent}
              onBookingConsentChange={(checked) => {
                setWhatsAppBookingConsent(checked);
                if (checked) setConsentError("");
              }}
              marketingConsent={whatsAppMarketingConsent}
              onMarketingConsentChange={setWhatsAppMarketingConsent}
              error={consentError}
            />

            {formErrors.submit && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                {formErrors.submit}
              </div>
            )}

            <div className="pt-2 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={isSubmittingBooking}
                  onClick={() => goToStep(2)}
                  className="px-5 py-3.5 rounded-2xl border border-[#CBD5E1] text-[#0F172A] font-bold text-xs inline-flex items-center gap-1.5 hover:bg-[#FAF9F5] transition cursor-pointer disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingBooking || !whatsAppBookingConsent}
                  className="flex-1 py-3.5 rounded-2xl bg-[#FEC401] hover:bg-[#eab308] text-[#000B3B] font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmittingBooking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Confirming Booking...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Cab Reservation</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* STEP 4: CONFIRMED & PRINTABLE RECEIPT */}
        {currentStep === 4 && (
          <>
            <div
              key="step-4"
              className="print:hidden w-full max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-[#E2E8F0] shadow-[0_20px_50px_-16px_rgba(0,11,59,0.16)] space-y-5 text-center animate-step-next mt-4"
            >
              <GlassCelebrationOrb size="md" />
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10.5px] font-bold uppercase tracking-wider text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Booking Request Logged
                </span>
                <h2 className="text-2xl sm:text-[26px] font-bold font-display text-[#000B3B] tracking-tight">
                  Thank You, {passengerName || "Esteemed Traveler"}!
                </h2>
                <p className="text-xs sm:text-[13px] text-[#64748B] max-w-md mx-auto leading-relaxed">
                  We&apos;ve received your trip request and will share your driver details on WhatsApp shortly.
                </p>
              </div>

              {/* Boarding-Pass Style Receipt Card */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAF9F5] overflow-hidden text-left shadow-sm">
                <div className="bg-gradient-to-r from-[#000B3B] to-[#0B2270] text-white px-5 py-3.5 flex items-center justify-between gap-3">
                  <BrandLogo size="sm" variant="light" showTagline={false} />
                  <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
                    <span className="text-[9.5px] text-[#FEC401] uppercase font-bold tracking-wider">Ref</span>
                    <strong className="font-mono text-xs sm:text-[13px] text-white font-black tracking-wide">
                      {bookingReference}
                    </strong>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      aria-label="Copy booking reference"
                      className="p-0.5 text-[#FEC401] hover:text-white cursor-pointer transition-colors"
                    >
                      {copiedRef ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Full Route Header (Never Truncated) */}
                <div className="px-5 py-4 bg-white border-b border-dashed border-[#CBD5E1] relative">
                  <span className="absolute -left-2 -bottom-2 w-4 h-4 rounded-full bg-white border border-[#E2E8F0]" />
                  <span className="absolute -right-2 -bottom-2 w-4 h-4 rounded-full bg-white border border-[#E2E8F0]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                    Trip Route
                  </span>
                  <p className="text-sm sm:text-[15px] font-semibold text-[#000B3B] leading-snug mt-1">
                    {tripSummaryLabel}
                  </p>
                </div>

                {/* Clean 3-Column Trip Specs */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Schedule
                    </span>
                    <strong className="text-xs font-bold text-[#000B3B] block mt-1 tabular-nums">
                      {formatDateDMY(pickupDate)}
                    </strong>
                    <span className="text-[11px] font-semibold text-[#475569] block mt-0.5 tabular-nums">
                      {formatTimeAMPM(pickupTime)}
                    </span>
                  </div>

                  <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Cab Category
                    </span>
                    <strong className="text-xs font-bold text-[#000B3B] block mt-1">
                      {selectedVehicle.name}
                    </strong>
                    <span className="text-[11px] font-medium text-[#64748B] block mt-0.5">
                      {passengerCount} Pax · {luggageCount} Bags
                    </span>
                  </div>

                  <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/75 p-3">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-emerald-700 block">
                      Confirmation
                    </span>
                    <strong className="text-xs font-bold text-emerald-900 block mt-1">
                      Via WhatsApp
                    </strong>
                    <span className="text-[10.5px] font-medium text-emerald-700/90 block mt-0.5">
                      Driver details soon
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
                <Link
                  href="/"
                  className="h-11 px-5 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] font-bold text-xs inline-flex items-center justify-center transition"
                >
                  Home
                </Link>
                <button
                  type="button"
                  onClick={() => typeof window !== "undefined" && window.print()}
                  className="h-11 px-5 rounded-xl bg-white hover:bg-[#FAF9F5] border border-[#CBD5E1] text-[#000B3B] font-bold text-xs inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Voucher</span>
                </button>
                <a
                  href={`${COMPANY_CONFIG.contact.whatsAppLink}?text=${encodeURIComponent(
                    `Hi Cabjatra Dispatch, I just booked reference ${bookingReference} (${tripSummaryLabel}) on ${pickupDate}. Please confirm my driver allocation.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#000B3B] to-[#0B2270] hover:from-[#09185C] hover:to-[#0F2C8C] text-white font-bold text-xs inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_-6px_rgba(0,11,59,0.5)] transition hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4 text-[#FEC401]" />
                  <span>WhatsApp Dispatch</span>
                </a>
              </div>
            </div>

            {/* PRINTABLE 1-PAGE WATERMARKED VOUCHER */}
            <div className="hidden print:block print-page-voucher w-full text-[#0F172A] font-sans bg-white relative">
              <div className="w-full h-2 bg-gradient-to-r from-[#000B3B] via-[#FEC401] to-[#000B3B] rounded-t-2xl" />
              <div className="border-2 border-[#000B3B] rounded-b-2xl p-6 relative overflow-hidden bg-white">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                  <div className="transform -rotate-[32deg] text-center select-none border-4 border-dashed border-[#000B3B]/10 rounded-3xl p-8 max-w-md">
                    <span className="block font-display font-black text-6xl tracking-[0.25em] text-[#000B3B]/10">
                      CABJATRA
                    </span>
                    <span className="block font-mono font-bold text-base tracking-[0.3em] text-[#000B3B]/15 mt-2 uppercase">
                      Official Booking Voucher
                    </span>
                    <span className="block font-mono text-[10px] tracking-widest text-[#000B3B]/15 mt-1 uppercase">
                      Verified Commercial Dispatch &bull; Odisha
                    </span>
                  </div>
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between pb-3.5 border-b-2 border-[#000B3B]">
                    <div>
                      <BrandLogo size="md" variant="dark" showTagline={false} />
                      <p className="text-xs font-bold text-[#000B3B] mt-1.5">
                        Booking Confirmation
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] block">
                        Booking Reference
                      </span>
                      <strong className="font-mono text-sm font-black text-[#000B3B] tracking-wider block">
                        {bookingReference}
                      </strong>
                      <span className="text-[9.5px] font-bold text-[#15803D] uppercase">
                        Pre-Allocated Voucher
                      </span>
                    </div>
                  </div>

                  <div className="border border-[#CBD5E1] rounded-xl p-3.5 bg-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-bold uppercase text-[#64748B] block">Trip Summary</span>
                        <strong className="text-sm font-black text-[#000B3B]">{tripSummaryLabel}</strong>
                        <span className="text-[10px] text-[#64748B] block">
                          {pickupDate} at {pickupTime}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-bold uppercase text-[#64748B] block">Vehicle</span>
                        <strong className="text-sm font-black text-[#000B3B]">{selectedVehicle.name}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 text-[11px]">
                    <div className="border border-[#CBD5E1] rounded-xl p-2.5 bg-white space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Passenger:</span>
                        <strong className="text-[#000B3B]">{passengerName}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Mobile:</span>
                        <strong className="text-[#000B3B] font-mono">{passengerPhone}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Group:</span>
                        <span className="font-semibold">{passengerCount} Pax, {luggageCount} Bags</span>
                      </div>
                    </div>
                    <div className="border border-[#CBD5E1] rounded-xl p-2.5 bg-white space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Booking Status:</span>
                        <strong className="text-[#000B3B]">Request Logged</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#15803D]">Confirmation:</span>
                        <strong className="text-[#15803D]">Via WhatsApp</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t-2 border-[#000B3B] flex items-center justify-between text-[9px] text-[#64748B]">
                    <span>CABJATRA MOBILITY SERVICES • support@cabjatra.com</span>
                    <span>24/7 Dispatch: {COMPANY_CONFIG.contact.phoneDisplay}</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function BookCabPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF9F5]">
          <div className="w-9 h-9 border-4 border-[#02146B] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CabBookingContent />
    </Suspense>
  );
}
