"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Car,
  Plane,
  Compass,
  Clock,
  MapPin,
  Users,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  Phone,
  User,
  Mail,
  Check,
  Printer,
  Copy,
  ChevronDown,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { VEHICLE_FLEET } from "@/data/vehicles";
import { WhatsAppConsentCheckbox } from "@/components/common/WhatsAppConsentCheckbox";
import { BrandLogo } from "@/components/common/BrandLogo";
import { GlassCelebrationOrb } from "@/components/common/GlassCelebrationOrb";

function getFormattedDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function CabBookingContent() {
  const searchParams = useSearchParams();

  // 1: Route & Schedule, 2: Choose Cab, 3: Contact & Confirm, 4: Confirmed
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [copiedRef, setCopiedRef] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);

  // Form Fields
  const [serviceType, setServiceType] = useState<"outstation" | "airport" | "hourly" | "local">("outstation");
  const [tripWay, setTripWay] = useState<"oneway" | "round">("oneway");
  const [pickupCity, setPickupCity] = useState("Bhubaneswar");
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropLocation, setDropLocation] = useState("Puri");
  const [flightNumber, setFlightNumber] = useState("");
  const [hourlyPackage, setHourlyPackage] = useState("8 Hours / 80 Km");
  const [pickupDate, setPickupDate] = useState(() => getFormattedDateOffset(0));
  const [pickupTime, setPickupTime] = useState("09:00");

  // Selected Vehicle
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("sedan");

  // Passenger & Contact Details
  const [passengerName, setPassengerName] = useState("");
  const [passengerPhone, setPassengerPhone] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [passengerCount, setPassengerCount] = useState(2);
  const [luggageCount, setLuggageCount] = useState(2);
  const [specialRequests, setSpecialRequests] = useState("");

  // WhatsApp Consent (Un-preselected)
  const [whatsAppBookingConsent, setWhatsAppBookingConsent] = useState(false);
  const [whatsAppMarketingConsent, setWhatsAppMarketingConsent] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [bookingReference, setBookingReference] = useState("");

  useEffect(() => {
    const srv = searchParams.get("service");
    if (srv) {
      if (srv.startsWith("airport")) setServiceType("airport");
      else if (srv.startsWith("outstation")) setServiceType("outstation");
      else if (srv.startsWith("hourly")) setServiceType("hourly");
      else if (srv.startsWith("local")) setServiceType("local");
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
  }, [searchParams]);

  const goToStep = (target: number) => {
    setSlideDir(target >= currentStep ? "next" : "prev");
    setCurrentStep(target);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const selectedVehicle =
    VEHICLE_FLEET.find((v) => v.id === selectedVehicleId) || VEHICLE_FLEET[1];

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

    let base = 1950;
    if (serviceType === "airport") {
      base = Math.round(650 * mult);
    } else if (serviceType === "hourly") {
      let hourlyBase = 1899;
      if (hourlyPackage.startsWith("4")) hourlyBase = 1199;
      else if (hourlyPackage.startsWith("12")) hourlyBase = 2599;
      base = Math.round(hourlyBase * mult);
    } else if (serviceType === "outstation") {
      base = Math.round(1950 * mult);
      if (tripWay === "round") base = Math.round(base * 1.8);
    } else {
      base = Math.round(550 * mult);
    }

    const advance10 = Math.round(base * 0.1);
    const balance90 = base - advance10;
    return { total: base, advance: advance10, balance: balance90 };
  };

  const fares = calculateEstimatedFare();

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!pickupCity.trim()) errors.pickupCity = "Please select a pickup city";
    if (serviceType !== "hourly" && !dropLocation.trim()) {
      errors.dropLocation = "Please enter your destination";
    }
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    goToStep(2);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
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
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    setBookingReference(`CJ-${randomSuffix}`);
    goToStep(4);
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
    { num: 1, label: "Route & Schedule" },
    { num: 2, label: "Choose Cab" },
    { num: 3, label: "Contact & Confirm" },
  ];

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#0F172A] overflow-hidden pb-14 sm:pb-20 print:min-h-0 print:pb-0 print:bg-white print:overflow-visible">
      {/* Top Navy Header Strip */}
      <div className="bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#000B3B] pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 border-b border-[#FEC401]/30 print:hidden">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#FEC401]/40 text-[10.5px] font-bold text-[#FEC401] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Zero Surge • 100% Commercial Yellow-Board</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Book Your Cab in 3 Easy Steps
          </h1>
          <p className="text-xs sm:text-sm text-white/80">
            Nothing to pay right now — 10% advance only after driver allocation.
          </p>
        </div>
      </div>

      {/* Centered Step-by-Step Container (No side-by-side summary) */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 -mt-6 relative z-10 print:mt-0 print:px-0 print:max-w-none">
        {/* Progress Bar (Steps 1–3) */}
        {currentStep <= 3 && (
          <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E2E8F0] shadow-md mb-5 print:hidden">
            <div className="flex items-center justify-between relative">
              {/* Background Line */}
              <div className="absolute left-6 right-6 top-4 h-1 bg-[#E2E8F0] rounded-full z-0" />
              {/* Active Animated Line */}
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
                        isActive
                          ? "text-[#000B3B]"
                          : isDone
                          ? "text-[#16A34A]"
                          : "text-[#64748B]"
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

        {/* STEP 1: ROUTE & SCHEDULE */}
        {currentStep === 1 && (
          <form
            key="step-1"
            onSubmit={handleStep1Next}
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-bold font-display text-[#000B3B]">
                Where &amp; when are you travelling?
              </h2>
              {serviceType === "outstation" && (
                <div className="inline-flex p-0.5 rounded-xl bg-[#F1F5F9] border border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setTripWay("oneway")}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      tripWay === "oneway" ? "bg-[#000B3B] text-white" : "text-[#64748B]"
                    }`}
                  >
                    One-Way
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripWay("round")}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      tripWay === "round" ? "bg-[#000B3B] text-white" : "text-[#64748B]"
                    }`}
                  >
                    Round-Trip
                  </button>
                </div>
              )}
            </div>

            {/* Service Type Quick Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "outstation", label: "Outstation", icon: Compass },
                { id: "airport", label: "Airport (BBI)", icon: Plane },
                { id: "hourly", label: "Hourly Rental", icon: Clock },
                { id: "local", label: "Local City", icon: MapPin },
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

            {/* Pickup & Drop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider flex items-center justify-between">
                  <span>Pickup City</span>
                  <span className="flex gap-1">
                    {["Bhubaneswar", "Puri", "Kataka"].map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setPickupCity(city)}
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold transition cursor-pointer ${
                          pickupCity === city
                            ? "bg-[#FEC401] text-[#000B3B]"
                            : "bg-[#F1F5F9] text-[#64748B] hover:text-[#000B3B]"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </span>
                </label>
                <input
                  type="text"
                  value={pickupCity}
                  onChange={(e) => setPickupCity(e.target.value)}
                  placeholder="e.g. Bhubaneswar Airport"
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                />
                {formErrors.pickupCity && (
                  <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.pickupCity}</p>
                )}
              </div>

              {serviceType === "hourly" ? (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                    Rental Package
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["4 Hours / 40 Km", "8 Hours / 80 Km", "12 Hours / 120 Km"].map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setHourlyPackage(pkg)}
                        className={`h-11 px-2 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                          hourlyPackage === pkg
                            ? "bg-[#000B3B] text-white border-[#000B3B]"
                            : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]"
                        }`}
                      >
                        {pkg.split(" / ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider flex items-center justify-between">
                    <span>Drop Destination</span>
                    <span className="flex gap-1">
                      {["Puri", "Konark", "BBI Airport"].map((dest) => (
                        <button
                          key={dest}
                          type="button"
                          onClick={() => setDropLocation(dest)}
                          className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold transition cursor-pointer ${
                            dropLocation === dest
                              ? "bg-[#FEC401] text-[#000B3B]"
                              : "bg-[#F1F5F9] text-[#64748B] hover:text-[#000B3B]"
                          }`}
                        >
                          {dest}
                        </button>
                      ))}
                    </span>
                  </label>
                  <input
                    type="text"
                    value={dropLocation}
                    onChange={(e) => setDropLocation(e.target.value)}
                    placeholder="e.g. Puri Jagannath Temple"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                  />
                  {formErrors.dropLocation && (
                    <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.dropLocation}</p>
                  )}
                </div>
              )}
            </div>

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
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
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
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] text-[#000B3B] font-black text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(254,196,1,0.35)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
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
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold font-display text-[#000B3B]">
                  Select Your Commercial Cab
                </h2>
                <p className="text-xs text-[#64748B]">
                  {pickupCity} ➔ {serviceType === "hourly" ? hourlyPackage : dropLocation} • {pickupDate}
                </p>
              </div>
              <div className="flex items-center gap-2 bg-[#F1F5F9] px-3 py-1.5 rounded-xl border border-[#E2E8F0] text-xs font-bold">
                <Users className="w-3.5 h-3.5 text-[#02146B]" />
                <button
                  type="button"
                  onClick={() => setPassengerCount(Math.max(1, passengerCount - 1))}
                  className="w-5 h-5 rounded bg-white border border-[#CBD5E1] cursor-pointer"
                >
                  -
                </button>
                <span>{passengerCount} Pax</span>
                <button
                  type="button"
                  onClick={() => setPassengerCount(Math.min(17, passengerCount + 1))}
                  className="w-5 h-5 rounded bg-white border border-[#CBD5E1] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {VEHICLE_FLEET.map((v) => {
                const isSelected = selectedVehicleId === v.id;
                const est = calculateEstimatedFare(v.category).total;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(v.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center gap-4 cursor-pointer ${
                      isSelected
                        ? "border-[#000B3B] bg-[#FAF9F5] ring-2 ring-[#FEC401] shadow-sm"
                        : "border-[#E2E8F0] bg-white hover:border-[#FEC401]/70"
                    }`}
                  >
                    <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-[#F1F5F9] shrink-0">
                      <Image src={v.image} alt={v.name} fill className="object-contain p-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#0F172A] truncate">{v.name}</span>
                        <span className="text-sm sm:text-base font-black text-[#000B3B] font-mono shrink-0">
                          ₹{est.toLocaleString("en-IN")}
                        </span>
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
                onClick={() => goToStep(3)}
                className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] text-[#000B3B] font-black text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(254,196,1,0.35)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>Continue • ₹{fares.total.toLocaleString("en-IN")}</span>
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
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            {/* Compact Inline Trip Summary Banner */}
            <div className="p-3.5 rounded-2xl bg-[#000B3B] text-white flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#FEC401] font-bold block">
                  {selectedVehicle.name} • {passengerCount} Pax
                </span>
                <strong className="text-sm font-bold block">
                  {pickupCity} ➔ {serviceType === "hourly" ? hourlyPackage : dropLocation}
                </strong>
                <span className="text-[11px] text-white/75">
                  {pickupDate} at {pickupTime}
                </span>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-[#FEC401] font-mono block">
                  ₹{fares.total.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-[#4ADE80] font-semibold block">
                  10% Adv: ₹{fares.advance.toLocaleString("en-IN")} (after confirm)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
                  <input
                    type="text"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                  />
                </div>
                {formErrors.name && (
                  <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.name}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  WhatsApp Mobile (+91) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
                  <input
                    type="tel"
                    value={passengerPhone}
                    onChange={(e) => setPassengerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
                  />
                </div>
                {formErrors.phone && (
                  <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.phone}</p>
                )}
              </div>
            </div>

            {/* Optional Details Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowOptionalDetails(!showOptionalDetails)}
                className="text-xs font-bold text-[#02146B] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${showOptionalDetails ? "rotate-180" : ""}`}
                />
                <span>+ Add Email, Exact Pickup Address, Flight No. or Note (Optional)</span>
              </button>

              {showOptionalDetails && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
                    <input
                      type="email"
                      value={passengerEmail}
                      onChange={(e) => setPassengerEmail(e.target.value)}
                      placeholder="Email address"
                      className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                    />
                  </div>
                  <input
                    type="text"
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    placeholder="Exact pickup landmark / hotel"
                    className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                  />
                  {serviceType === "airport" && (
                    <input
                      type="text"
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                      placeholder="Flight Number (e.g. 6E-214)"
                      className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                    />
                  )}
                  <input
                    type="text"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Special notes for driver"
                    className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold sm:col-span-2"
                  />
                </div>
              )}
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

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="px-5 py-3.5 rounded-2xl border border-[#CBD5E1] text-[#0F172A] font-bold text-xs inline-flex items-center gap-1.5 hover:bg-[#FAF9F5] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] text-[#000B3B] font-black text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(254,196,1,0.35)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>Confirm Cab Reservation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: CONFIRMED & PRINTABLE RECEIPT */}
        {currentStep === 4 && (
          <>
            <div
              key="step-4"
              className="print:hidden w-full max-w-lg mx-auto bg-white rounded-3xl p-5 sm:p-6 border border-[#D5DDD5] shadow-2xl space-y-3.5 text-center animate-step-next mt-4"
            >
              <GlassCelebrationOrb size="md" />
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold font-display text-[#0F172A]">
                  Thank You, {passengerName || "Esteemed Traveler"}!
                </h2>
                <p className="text-xs text-[#556464]">
                  Your cab reservation is logged. We&apos;ll confirm your driver on WhatsApp shortly.
                </p>
              </div>

              <div className="rounded-2xl border border-[#D5DDD5] bg-[#FAF9F5] overflow-hidden text-left text-xs">
                <div className="bg-[#02146B] text-white px-4 py-2.5 flex items-center justify-between">
                  <BrandLogo size="sm" variant="light" showTagline={false} />
                  <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 rounded-lg border border-white/15">
                    <span className="text-[9px] text-[#A7F3D0] uppercase">Ref:</span>
                    <strong className="font-mono text-xs text-[#FAF9F5] font-black">{bookingReference}</strong>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="p-0.5 text-[#FEC401] hover:text-white cursor-pointer"
                    >
                      {copiedRef ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-2 gap-3 divide-x divide-[#E5ECE5]">
                  <div className="space-y-1.5">
                    <div>
                      <span className="text-[9px] text-[#8A9797] block uppercase font-bold">Route</span>
                      <strong className="text-xs font-bold text-[#0F172A] block truncate">
                        {pickupCity} ➔ {serviceType === "hourly" ? hourlyPackage : dropLocation}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#8A9797] block uppercase font-bold">Schedule</span>
                      <span className="text-xs font-semibold text-[#02146B] block">
                        {pickupDate} at {pickupTime}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-[#8A9797] block uppercase font-bold">Vehicle</span>
                      <span className="text-xs font-semibold text-[#0F172A] block">{selectedVehicle.name}</span>
                    </div>
                  </div>
                  <div className="pl-3 space-y-1.5">
                    <div>
                      <span className="text-[9px] text-[#8A9797] block uppercase font-bold">Estimated Tariff</span>
                      <strong className="text-sm font-black text-[#0F172A] block">
                        ₹{fares.total.toLocaleString("en-IN")}
                      </strong>
                    </div>
                    <div className="bg-[#F1F5F9] p-1.5 rounded-lg border border-[#C1DAD7]">
                      <span className="text-[9px] font-bold text-[#02146B] block uppercase">10% Advance</span>
                      <strong className="text-xs font-extrabold text-[#02146B]">
                        ₹{fares.advance.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-center gap-2">
                <Link
                  href="/"
                  className="px-4 py-2.5 rounded-xl bg-[#FAF9F5] hover:bg-[#EEF2EE] border border-[#D5DDD5] text-[#0F172A] font-bold text-xs transition"
                >
                  Home
                </Link>
                <button
                  type="button"
                  onClick={() => typeof window !== "undefined" && window.print()}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#FAF9F5] border border-[#D5DDD5] text-[#02146B] font-bold text-xs inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
                <a
                  href={`${COMPANY_CONFIG.contact.whatsAppLink}?text=${encodeURIComponent(
                    `Hi Cabjatra Dispatch, I just booked reference ${bookingReference} (${pickupCity} to ${
                      serviceType === "hourly" ? hourlyPackage : dropLocation
                    }) on ${pickupDate}. Please confirm my driver allocation.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#02146B] hover:bg-[#001162] text-white font-bold text-xs inline-flex items-center gap-1.5 transition"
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
                      <h2 className="text-xs font-black font-display text-[#000B3B] uppercase tracking-wider mt-1.5">
                        Official Travel Voucher &amp; Tax Receipt
                      </h2>
                      <p className="text-[10px] font-medium text-[#64748B]">
                        CabJatra Mobility Services &bull; Odisha Commercial Tourist Fleet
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
                        <span className="text-[9px] font-bold uppercase text-[#64748B] block">Origin</span>
                        <strong className="text-base font-black text-[#000B3B]">{pickupCity}</strong>
                        <span className="text-[10px] text-[#64748B] block">
                          {pickupDate} at {pickupTime}
                        </span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[#000B3B]" />
                      <div className="text-right">
                        <span className="text-[9px] font-bold uppercase text-[#64748B] block">Destination</span>
                        <strong className="text-base font-black text-[#000B3B]">
                          {serviceType === "hourly" ? hourlyPackage : dropLocation}
                        </strong>
                        <span className="text-[10px] text-[#15803D] font-bold block">{selectedVehicle.name}</span>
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
                        <span className="text-[#64748B]">Total Fixed Tariff:</span>
                        <strong className="text-[#000B3B] font-mono">₹{fares.total.toLocaleString("en-IN")}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#15803D]">10% Advance:</span>
                        <strong className="text-[#15803D] font-mono">₹{fares.advance.toLocaleString("en-IN")}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#B45309]">90% Balance at Drop:</span>
                        <strong className="text-[#B45309] font-mono">₹{fares.balance.toLocaleString("en-IN")}</strong>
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
