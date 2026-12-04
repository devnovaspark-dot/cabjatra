"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Calendar,
  Users,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Car,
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

function getFormattedDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function TourBookingContent() {
  const searchParams = useSearchParams();

  const [isConfirmed, setIsConfirmed] = useState(false);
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
    setIsConfirmed(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyRef = () => {
    if (!enquiryRefId) return;
    navigator.clipboard.writeText(enquiryRefId);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2200);
  };

  const tomorrowStr = getFormattedDateOffset(1);
  const in3DaysStr = getFormattedDateOffset(3);

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#0F172A] overflow-hidden pb-14 sm:pb-20 print:min-h-0 print:pb-0 print:bg-white print:overflow-visible">
      {/* Top Header */}
      <div className="bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#000B3B] pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 border-b border-[#FEC401]/30 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#FEC401]/40 text-[10.5px] font-bold text-[#FEC401] uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Private Standby Chauffeur • Flexible Sightseeing</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight">
              Book Your Odisha Tour Package
            </h1>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Choose your Odisha circuit, pick your cab class, and reserve in 60 seconds. Zero upfront lock-in.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/90 bg-black/30 px-4 py-2.5 rounded-2xl border border-white/15 shrink-0 self-start sm:self-auto">
            <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
            <span>Customised around your family&apos;s pace</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-10 print:mt-0 print:px-0">
        {!isConfirmed ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: 1-SCREEN FORM */}
            <div className="lg:col-span-7 space-y-5">
              {/* 1. PICK TOUR CIRCUIT */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E2E8F0] shadow-[0_10px_30px_rgba(0,11,59,0.06)] space-y-4">
                <h2 className="text-base sm:text-lg font-bold font-display text-[#000B3B] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#000B3B] text-[#FEC401] text-xs font-black flex items-center justify-center">
                    1
                  </span>
                  <span>Select Tour Package</span>
                </h2>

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
              </div>

              {/* 2. DATE, PICKUP & VEHICLE */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E2E8F0] shadow-[0_10px_30px_rgba(0,11,59,0.06)] space-y-4">
                <h2 className="text-base sm:text-lg font-bold font-display text-[#000B3B] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#000B3B] text-[#FEC401] text-xs font-black flex items-center justify-center">
                    2
                  </span>
                  <span>Travel Date, City &amp; Vehicle</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-xs font-semibold"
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

                {/* Vehicle Class Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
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
              </div>

              {/* 3. CONTACT & SUBMIT */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E2E8F0] shadow-[0_10px_30px_rgba(0,11,59,0.06)] space-y-4">
                <h2 className="text-base sm:text-lg font-bold font-display text-[#000B3B] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#000B3B] text-[#FEC401] text-xs font-black flex items-center justify-center">
                    3
                  </span>
                  <span>Your Contact Details</span>
                </h2>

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

                <button
                  type="submit"
                  className="w-full lg:hidden py-4 rounded-2xl bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] text-[#000B3B] font-black text-sm flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(254,196,1,0.35)] cursor-pointer"
                >
                  <span>Request Tour Quote &amp; Reserve</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: STICKY TOUR SUMMARY */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#000B3B] text-white rounded-3xl p-6 border border-[#FEC401]/40 shadow-2xl space-y-5">
                <div className="relative h-36 rounded-2xl overflow-hidden border border-white/15">
                  <Image src={currentTour.heroImage} alt={currentTour.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FEC401] text-[#000B3B] px-2 py-0.5 rounded-full">
                      {currentTour.duration}
                    </span>
                    <h3 className="text-lg font-bold font-display text-white mt-1 leading-tight">
                      {currentTour.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/70">Destinations</span>
                    <strong className="text-white text-right max-w-[60%] truncate">
                      {currentTour.destinations.join(" • ")}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Start Date &amp; City</span>
                    <strong className="text-[#FEC401]">
                      {travelDate} • {pickupCity}
                    </strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Travelers</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                        className="w-5 h-5 rounded bg-white/15 text-white font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-bold">{travelersCount} Travelers</span>
                      <button
                        type="button"
                        onClick={() => setTravelersCount(Math.min(17, travelersCount + 1))}
                        className="w-5 h-5 rounded bg-white/15 text-white font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/35 border border-white/15 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-white/75 block">Indicative Starting Tariff</span>
                    <span className="text-[10px] text-[#4ADE80]">Includes private cab, fuel &amp; driver</span>
                  </div>
                  <span className="text-xl font-black font-display text-[#FEC401]">
                    {selectedVehicleType === "sedan"
                      ? currentTour.indicativePrice.sedan
                      : selectedVehicleType === "mini-bus"
                      ? "Custom Quote"
                      : currentTour.indicativePrice.suv}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] text-[#000B3B] font-black text-sm flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(254,196,1,0.4)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <span>Request Tour Quote &amp; Reserve</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-center text-white/75">
                  Zero payment required now. Our tour desk sends your customised quote on WhatsApp within 15 mins.
                </p>
              </div>
            </div>
          </form>
        ) : (
          /* ================= CONFIRMATION & PRINTABLE VOUCHER ================= */
          <>
            <div className="print:hidden w-full max-w-lg mx-auto bg-white rounded-3xl p-5 sm:p-6 border border-[#D5DDD5] shadow-2xl space-y-3.5 text-center animate-in zoom-in-95 duration-300 mt-4">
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
