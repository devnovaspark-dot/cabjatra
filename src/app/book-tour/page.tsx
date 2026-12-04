"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Users,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  Phone,
  User,
  Mail,
  Printer,
  Copy,
  Check,
  ChevronDown,
} from "lucide-react";
import { ODISHA_TOURS } from "@/data/destinations";
import { COMPANY_CONFIG } from "@/data/company";
import { WhatsAppConsentCheckbox } from "@/components/common/WhatsAppConsentCheckbox";
import { BrandLogo } from "@/components/common/BrandLogo";
import { GlassCelebrationOrb } from "@/components/common/GlassCelebrationOrb";
import { DateInputDMY } from "@/components/common/DateInputDMY";

function getFormattedDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function TourBookingContent() {
  const searchParams = useSearchParams();

  // 1: Select Package, 2: Date & Vehicle, 3: Contact & Reserve, 4: Confirmed
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [copiedRef, setCopiedRef] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);

  const [selectedTourSlug, setSelectedTourSlug] = useState<string>("golden-triangle-odisha");
  const [selectedVehicleType, setSelectedVehicleType] = useState<string>("sedan");
  const [travelDate, setTravelDate] = useState(() => getFormattedDateOffset(1));
  const [travelersCount, setTravelersCount] = useState(4);
  const [pickupCity, setPickupCity] = useState("Bhubaneswar");
  const [pickupLocation, setPickupLocation] = useState("");

  const [primaryName, setPrimaryName] = useState("");
  const [primaryPhone, setPrimaryPhone] = useState("");
  const [primaryEmail, setPrimaryEmail] = useState("");
  const [customRequests, setCustomRequests] = useState("");

  const [whatsAppConsent, setWhatsAppConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [enquiryRefId, setEnquiryRefId] = useState("");

  useEffect(() => {
    const tourParam = searchParams.get("tour");
    if (tourParam && ODISHA_TOURS.some((t) => t.slug === tourParam)) {
      setSelectedTourSlug(tourParam);
    }
    const destParam = searchParams.get("destination");
    if (destParam) {
      if (destParam === "puri" || destParam === "konark") {
        setSelectedTourSlug("puri-konark-same-day");
      } else if (destParam === "chilika") {
        setSelectedTourSlug("chilika-lake-nature-trail");
      }
    }
  }, [searchParams]);

  const goToStep = (target: number) => {
    setSlideDir(target >= currentStep ? "next" : "prev");
    setCurrentStep(target);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const currentTour =
    ODISHA_TOURS.find((t) => t.slug === selectedTourSlug) || ODISHA_TOURS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!primaryName.trim() || primaryName.trim().length < 2) {
      errors.name = "Please enter lead traveler name";
    }
    if (primaryPhone.replace(/\D/g, "").length < 10) {
      errors.phone = "Please enter a valid 10-digit WhatsApp mobile number";
    }
    if (!whatsAppConsent) {
      setConsentError("Please check the WhatsApp consent box so our tour desk can send your itinerary.");
    } else {
      setConsentError("");
    }

    if (Object.keys(errors).length > 0 || !whatsAppConsent) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    setEnquiryRefId(`CJ-TOUR-${randomSuffix}`);
    goToStep(4);
  };

  const handleCopyRef = () => {
    if (!enquiryRefId) return;
    navigator.clipboard.writeText(enquiryRefId);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2200);
  };

  const tomorrowStr = getFormattedDateOffset(1);
  const in3DaysStr = getFormattedDateOffset(3);

  const stepsMeta = [
    { num: 1, label: "Select Tour" },
    { num: 2, label: "Date & Vehicle" },
    { num: 3, label: "Contact & Reserve" },
  ];

  const selectedPrice =
    selectedVehicleType === "sedan"
      ? currentTour.indicativePrice.sedan
      : selectedVehicleType === "mini-bus"
      ? "Custom Quote"
      : currentTour.indicativePrice.suv;

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#0F172A] overflow-hidden pb-14 sm:pb-20 print:min-h-0 print:pb-0 print:bg-white print:overflow-visible">
      {/* Top Header with Smiling Traveler & Cab Background */}
      <div className="relative overflow-hidden pt-32 sm:pt-36 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#FEC401]/30 print:hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=85&w=1920&auto=format&fit=crop"
            alt="Happy traveler enjoying an Odisha cab tour"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/75" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-[#FEC401]/40 text-[10.5px] font-bold text-[#FEC401] uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Private Standby Chauffeur • Flexible Sightseeing</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight drop-shadow-md">
            Book Odisha Tour Package by Cab
          </h1>
          <p className="text-xs sm:text-sm text-white/90 drop-shadow-sm">
            Zero upfront lock-in — customised around your family&apos;s pace.
          </p>
        </div>
      </div>

      {/* Centered Step-by-Step Container */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 -mt-6 relative z-10 print:mt-0 print:px-0 print:max-w-none">
        {/* Progress Bar */}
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

        {/* STEP 1: SELECT TOUR PACKAGE */}
        {currentStep === 1 && (
          <div
            key="tour-step-1"
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-display text-[#000B3B]">
                Choose Your Odisha Tour Package
              </h2>
              <p className="text-xs text-[#64748B]">
                Private AC cab with experienced local driver included.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ODISHA_TOURS.map((tour) => {
                const active = selectedTourSlug === tour.slug;
                return (
                  <button
                    key={tour.slug}
                    type="button"
                    onClick={() => setSelectedTourSlug(tour.slug)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                      active
                        ? "border-[#000B3B] bg-[#FAF9F5] ring-2 ring-[#FEC401] shadow-sm"
                        : "border-[#E2E8F0] bg-white hover:border-[#FEC401]/70"
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                      <Image src={tour.heroImage} alt={tour.title} fill className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[9.5px] font-bold uppercase text-[#02146B] bg-[#E0E7FF] px-2 py-0.5 rounded-full">
                        {tour.duration}
                      </span>
                      <h3 className="text-xs font-bold text-[#0F172A] mt-1 truncate">{tour.title}</h3>
                      <p className="text-[11px] font-black text-[#000B3B] mt-0.5">
                        From {tour.indicativePrice.sedan}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToStep(2)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] text-[#000B3B] font-black text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(254,196,1,0.35)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>Continue to Date &amp; Vehicle</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: DATE, PICKUP & VEHICLE */}
        {currentStep === 2 && (
          <div
            key="tour-step-2"
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold font-display text-[#000B3B]">
                  Travel Date &amp; Cab Class
                </h2>
                <p className="text-xs text-[#64748B]">
                  {currentTour.title} ({currentTour.duration})
                </p>
              </div>
              <div className="flex items-center gap-2 bg-[#F1F5F9] px-3 py-1.5 rounded-xl border border-[#E2E8F0] text-xs font-bold">
                <Users className="w-3.5 h-3.5 text-[#02146B]" />
                <button
                  type="button"
                  onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                  className="w-5 h-5 rounded bg-white border border-[#CBD5E1] cursor-pointer"
                >
                  -
                </button>
                <span>{travelersCount} Pax</span>
                <button
                  type="button"
                  onClick={() => setTravelersCount(Math.min(17, travelersCount + 1))}
                  className="w-5 h-5 rounded bg-white border border-[#CBD5E1] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider flex items-center justify-between">
                  <span>Start Date</span>
                  <span className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setTravelDate(tomorrowStr)}
                      className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold cursor-pointer ${
                        travelDate === tomorrowStr ? "bg-[#000B3B] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                      }`}
                    >
                      Tomorrow
                    </button>
                    <button
                      type="button"
                      onClick={() => setTravelDate(in3DaysStr)}
                      className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold cursor-pointer ${
                        travelDate === in3DaysStr ? "bg-[#000B3B] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                      }`}
                    >
                      In 3 Days
                    </button>
                  </span>
                </label>
                <DateInputDMY
                  value={travelDate}
                  onChange={setTravelDate}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold text-[#0F172A] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FEC401]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  Pickup City
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {["Bhubaneswar", "Puri", "Kataka"].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setPickupCity(city)}
                      className={`h-11 rounded-xl border text-xs font-bold transition cursor-pointer ${
                        pickupCity === city
                          ? "bg-[#000B3B] text-white border-[#000B3B]"
                          : "bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: "sedan", label: "Prime Sedan", cap: "4 Pax", price: currentTour.indicativePrice.sedan },
                { id: "suv", label: "SUV", cap: "6 Pax", price: currentTour.indicativePrice.suv },
                { id: "large-car", label: "Innova Crysta", cap: "7 Pax", price: currentTour.indicativePrice.suv },
                { id: "mini-bus", label: "Tempo Traveller", cap: "12-17 Pax", price: "Custom Quote" },
              ].map((v) => {
                const active = selectedVehicleType === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVehicleType(v.id)}
                    className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? "border-[#000B3B] bg-[#FAF9F5] ring-2 ring-[#FEC401]"
                        : "border-[#E2E8F0] bg-white hover:border-[#FEC401]/70"
                    }`}
                  >
                    <div className="text-xs font-bold text-[#0F172A]">{v.label}</div>
                    <div className="text-[10px] text-[#64748B]">{v.cap}</div>
                    <div className="text-xs font-black text-[#000B3B] mt-1">{v.price}</div>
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
                <span>Continue • {selectedPrice}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT & RESERVE */}
        {currentStep === 3 && (
          <form
            key="tour-step-3"
            onSubmit={handleSubmit}
            className={`bg-white rounded-3xl p-5 sm:p-7 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,11,59,0.08)] space-y-5 ${
              slideDir === "next" ? "animate-step-next" : "animate-step-prev"
            }`}
          >
            {/* Compact Inline Tour Summary */}
            <div className="p-3.5 rounded-2xl bg-[#000B3B] text-white flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#FEC401] font-bold block">
                  {currentTour.duration} • {travelersCount} Travelers
                </span>
                <strong className="text-sm font-bold block">{currentTour.title}</strong>
                <span className="text-[11px] text-white/75">
                  From {pickupCity} on {travelDate}
                </span>
              </div>
              <div className="text-right">
                <span className="text-base font-black text-[#FEC401] font-mono block">{selectedPrice}</span>
                <span className="text-[10px] text-[#4ADE80] font-semibold block">Zero Upfront Lock-in</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  Lead Traveler Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
                  <input
                    type="text"
                    value={primaryName}
                    onChange={(e) => setPrimaryName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                  />
                </div>
                {formErrors.name && <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.name}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                  WhatsApp Mobile (+91) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
                  <input
                    type="tel"
                    value={primaryPhone}
                    onChange={(e) => setPrimaryPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                  />
                </div>
                {formErrors.phone && <p className="text-[10.5px] text-rose-600 font-semibold">{formErrors.phone}</p>}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowOptionalDetails(!showOptionalDetails)}
                className="text-xs font-bold text-[#02146B] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${showOptionalDetails ? "rotate-180" : ""}`}
                />
                <span>+ Add Email, Pickup Hotel or Custom Stops (Optional)</span>
              </button>

              {showOptionalDetails && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
                    <input
                      type="email"
                      value={primaryEmail}
                      onChange={(e) => setPrimaryEmail(e.target.value)}
                      placeholder="Email address (optional)"
                      className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                    />
                  </div>
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Pickup hotel / airport / station"
                    className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={customRequests}
                    onChange={(e) => setCustomRequests(e.target.value)}
                    placeholder="Custom sightseeing stops or notes"
                    className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold sm:col-span-2"
                  />
                </div>
              )}
            </div>

            <WhatsAppConsentCheckbox
              bookingConsent={whatsAppConsent}
              onBookingConsentChange={(checked) => {
                setWhatsAppConsent(checked);
                if (checked) setConsentError("");
              }}
              marketingConsent={marketingConsent}
              onMarketingConsentChange={setMarketingConsent}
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
                <span>Request Tour Quote &amp; Reserve</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: CONFIRMED & PRINTABLE VOUCHER */}
        {currentStep === 4 && (
          <>
            <div
              key="tour-step-4"
              className="print:hidden w-full max-w-lg mx-auto bg-white rounded-3xl p-5 sm:p-6 border border-[#D5DDD5] shadow-2xl space-y-3.5 text-center animate-step-next mt-4"
            >
              <GlassCelebrationOrb size="md" />
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold font-display text-[#0F172A]">
                  Tour Request Logged, {primaryName || "Esteemed Traveler"}!
                </h2>
                <p className="text-xs text-[#556464]">
                  Our Odisha tour desk will send your confirmed itinerary and tariff on WhatsApp shortly.
                </p>
              </div>

              <div className="rounded-2xl border border-[#D5DDD5] bg-[#FAF9F5] overflow-hidden text-left text-xs">
                <div className="bg-[#02146B] text-white px-4 py-2.5 flex items-center justify-between">
                  <BrandLogo size="sm" variant="light" showTagline={false} />
                  <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 rounded-lg border border-white/15">
                    <span className="text-[9px] text-[#A7F3D0] uppercase">Ref:</span>
                    <strong className="font-mono text-xs text-[#FAF9F5] font-black">{enquiryRefId}</strong>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="p-0.5 text-[#FEC401] hover:text-white cursor-pointer"
                    >
                      {copiedRef ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Package:</span>
                    <strong className="text-[#0F172A]">{currentTour.title} ({currentTour.duration})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Start Date &amp; City:</span>
                    <strong className="text-[#02146B]">{travelDate} • {pickupCity}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Travelers:</span>
                    <strong className="text-[#0F172A]">{travelersCount} Travelers</strong>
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
                  <span>Print Slip</span>
                </button>
                <a
                  href={`${COMPANY_CONFIG.contact.whatsAppLink}?text=${encodeURIComponent(
                    `Hi Cabjatra Tour Desk, I just requested custom quote ${enquiryRefId} for ${currentTour.title} (${currentTour.duration}) starting on ${travelDate} with ${travelersCount} travelers. Please share the detailed itinerary and tariff.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#02146B] hover:bg-[#001162] text-white font-bold text-xs inline-flex items-center gap-1.5 transition"
                >
                  <MessageSquare className="w-4 h-4 text-[#FEC401]" />
                  <span>WhatsApp Tour Desk</span>
                </a>
              </div>
            </div>

            {/* PRINTABLE 1-PAGE WATERMARKED TOUR VOUCHER */}
            <div className="hidden print:block print-page-voucher w-full text-[#0F172A] font-sans bg-white relative">
              <div className="w-full h-2 bg-gradient-to-r from-[#000B3B] via-[#FEC401] to-[#000B3B] rounded-t-2xl" />
              <div className="border-2 border-[#000B3B] rounded-b-2xl p-6 relative overflow-hidden bg-white">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                  <div className="transform -rotate-[32deg] text-center select-none border-4 border-dashed border-[#000B3B]/10 rounded-3xl p-8 max-w-md">
                    <span className="block font-display font-black text-6xl tracking-[0.25em] text-[#000B3B]/10">
                      CABJATRA
                    </span>
                    <span className="block font-mono font-bold text-base tracking-[0.3em] text-[#000B3B]/15 mt-2 uppercase">
                      Curated Tour Itinerary
                    </span>
                  </div>
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between pb-3.5 border-b-2 border-[#000B3B]">
                    <div>
                      <BrandLogo size="md" variant="dark" showTagline={false} />
                      <h2 className="text-xs font-black font-display text-[#000B3B] uppercase tracking-wider mt-1.5">
                        Official Tour Confirmation &amp; Itinerary Manifest
                      </h2>
                    </div>
                    <div className="text-right">
                      <span className="text-[9.5px] font-bold uppercase text-[#64748B] block">Enquiry Reference</span>
                      <strong className="font-mono text-sm font-black text-[#000B3B]">{enquiryRefId}</strong>
                    </div>
                  </div>

                  <div className="border border-[#CBD5E1] rounded-xl p-3.5 bg-white space-y-2 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Package:</span>
                      <strong className="text-[#000B3B]">{currentTour.title} ({currentTour.duration})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Destinations:</span>
                      <strong className="text-[#000B3B]">{currentTour.destinations.join(" • ")}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Traveler:</span>
                      <strong className="text-[#000B3B]">{primaryName} ({primaryPhone})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Departure:</span>
                      <strong className="text-[#000B3B]">{pickupCity} on {travelDate} ({travelersCount} Pax)</strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t-2 border-[#000B3B] flex items-center justify-between text-[9px] text-[#64748B]">
                    <span>CABJATRA BESPOKE TOUR DESK • support@cabjatra.com</span>
                    <span>Direct Tour Desk: {COMPANY_CONFIG.contact.phoneDisplay}</span>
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

export default function BookTourPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF9F5]">
          <div className="w-9 h-9 border-4 border-[#02146B] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <TourBookingContent />
    </Suspense>
  );
}
