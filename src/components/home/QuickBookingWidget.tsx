"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { DateInputDMY } from "@/components/common/DateInputDMY";
import { TimeInputAMPM } from "@/components/common/TimeInputAMPM";
import {
  MapPin,
  Calendar,
  Clock,
  Compass,
  Plane,
  ArrowRight,
  ArrowLeftRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";

function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

const DESTINATION_OPTIONS = [
  "Puri (Jagannath Temple / Beach)",
  "Konark (Sun Temple / Marine Drive)",
  "Bhubaneswar (Local / BBI Airport)",
  "Kataka (Cuttack / High Court)",
  "Chilika Lake (Satapada)",
  "Dhauli & Khandagiri Caves",
  "Gopalpur-on-Sea",
];

interface QuickBookingWidgetProps {
  defaultCity?: "Bhubaneswar" | "Kataka" | "Puri";
}

export const QuickBookingWidget: React.FC<QuickBookingWidgetProps> = ({
  defaultCity = "Bhubaneswar",
}) => {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<"hourly" | "daily" | "transfer" | "outstation">("hourly");
  const [subOption, setSubOption] = useState("8 Hours / 80 Km");
  const [pickupCity, setPickupCity] = useState<string>(defaultCity);
  const [dropLocation, setDropLocation] = useState("Puri (Jagannath Temple / Beach)");
  const [pickupDate, setPickupDate] = useState(() => getTodayDate());
  const [pickupTime, setPickupTime] = useState("09:00");

  const handleSwapLocations = () => {
    const prevPickup = pickupCity;
    const prevDrop = dropLocation;
    setPickupCity(prevDrop);
    setDropLocation(prevPickup);
  };

  const pickupOptions = ["Bhubaneswar", "Kataka", "Puri"];
  const allPickupOptions = pickupOptions.includes(pickupCity)
    ? pickupOptions
    : [pickupCity, ...pickupOptions];
  const allDestinationOptions = DESTINATION_OPTIONS.includes(dropLocation)
    ? DESTINATION_OPTIONS
    : [dropLocation, ...DESTINATION_OPTIONS];

  const handleStartBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      service: serviceType,
      from: pickupCity,
      to: dropLocation,
      pkg: subOption,
      date: pickupDate,
      time: pickupTime,
      step: "2",
    });
    router.push(`/book-cab?${query.toString()}`);
  };

  const tabs = [
    { id: "hourly", label: "Hire by the Hour", icon: Clock, defaultSub: "8 Hours / 80 Km" },
    { id: "daily", label: "Hire by the Day", icon: Calendar, defaultSub: "1 Day / 250 Km" },
    { id: "transfer", label: "Transfers", icon: Plane, defaultSub: "Airport Pickup / Drop" },
    { id: "outstation", label: "Outstation", icon: Compass, defaultSub: "One-Way" },
  ] as const;

  const subOptionsMap: Record<typeof serviceType, { label: string; value: string }[]> = {
    hourly: [
      { label: "4 hours (40 km)", value: "4 Hours / 40 Km" },
      { label: "8 hours (80 km)", value: "8 Hours / 80 Km" },
      { label: "12 hours (120 km)", value: "12 Hours / 120 Km" },
    ],
    daily: [
      { label: "1 day (250 km)", value: "1 Day / 250 Km" },
      { label: "2 days (500 km)", value: "2 Days / 500 Km" },
      { label: "3 days (750 km)", value: "3 Days / 750 Km" },
    ],
    transfer: [
      { label: "Airport pickup / drop", value: "Airport Pickup / Drop" },
      { label: "Railway station pickup / drop", value: "Railway Station Pickup / Drop" },
    ],
    outstation: [
      { label: "One-Way Drop", value: "One-Way" },
      { label: "Round-Trip", value: "Round-Trip" },
    ],
  };

  const optionLabelMap: Record<typeof serviceType, string> = {
    hourly: "Hour Package",
    daily: "Day Package",
    transfer: "Transfer Type",
    outstation: "Trip Type",
  };

  return (
    <div className="w-full bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#000B3B] rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white relative shadow-2xl border border-[#FEC401]/35">
      {/* Top Amber Corner Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#FEC401]/12 rounded-full blur-3xl pointer-events-none" />

      {/* 4 Purpose Tabs */}
      <div
        role="tablist"
        aria-label="Booking type"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#000622]/75 rounded-2xl mb-4 sm:mb-5 border border-white/15 shadow-inner"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = serviceType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setServiceType(tab.id);
                setSubOption(tab.defaultSub);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-2 select-none cursor-pointer transition-all duration-150 ${
                isActive
                  ? "bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] font-extrabold border border-[#FEF08A]/70 shadow-[0_2px_10px_rgba(254,196,1,0.3)]"
                  : "bg-white/[0.06] hover:bg-white/[0.13] text-white/90 hover:text-white font-semibold border border-white/10 hover:border-white/25"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-[#001162]" : "text-[#FEC401]"}`} />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Clean Form Row: Pickup | Swap | Destination | Package/Option | Date & Time | CTA */}
      <form onSubmit={handleStartBooking} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        {/* 1 & 2. Pickup + Swap + Destination */}
        <div className="sm:col-span-2 lg:col-span-5 grid grid-cols-[1fr_auto_1fr] gap-1.5 items-end">
          <div className="space-y-1 min-w-0">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
              <span className="truncate">Pickup</span>
            </label>
            <select
              value={pickupCity}
              onChange={(e) => setPickupCity(e.target.value)}
              className="w-full h-11 px-2.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
            >
              {allPickupOptions.map((city) => (
                <option key={city} value={city}>
                  {city === "Kataka" ? "Kataka (Cuttack)" : city}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwapLocations}
            title="Swap pickup and drop"
            aria-label="Swap pickup and drop locations"
            className="h-9 w-9 mb-1 rounded-full bg-white/15 hover:bg-[#FEC401] text-[#FEC401] hover:text-[#001162] border border-white/25 hover:border-[#FEC401] flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-95"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>

          <div className="space-y-1 min-w-0">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
              <span className="truncate">Drop</span>
            </label>
            <select
              value={dropLocation}
              onChange={(e) => setDropLocation(e.target.value)}
              className="w-full h-11 px-2.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
            >
              {allDestinationOptions.map((dest) => (
                <option key={dest} value={dest}>
                  {dest === "Kataka" ? "Kataka (Cuttack)" : dest}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 3. Option / Package Dropdown */}
        <div className="lg:col-span-2 space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>{optionLabelMap[serviceType]}</span>
          </label>
          <select
            value={subOption}
            onChange={(e) => setSubOption(e.target.value)}
            className="w-full h-11 px-3 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
          >
            {subOptionsMap[serviceType].map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Date & Time */}
        <div className="lg:col-span-3 space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>Date &amp; Time</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <DateInputDMY
              value={pickupDate}
              onChange={setPickupDate}
              className="w-full h-11 px-2.5 rounded-xl border border-white/20 bg-white text-[11px] font-bold text-[#0F172A] shadow-sm focus-within:ring-2 focus-within:ring-[#FEC401]"
              required
            />
            <TimeInputAMPM
              value={pickupTime}
              onChange={setPickupTime}
              className="w-full h-11 px-2.5 rounded-xl border border-white/20 bg-white text-[11px] font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401]"
            />
          </div>
        </div>

        {/* 5. Book CTA */}
        <div className="lg:col-span-2 flex flex-col justify-end sm:col-span-2">
          <button
            type="submit"
            className="w-full h-11 rounded-xl font-bold text-xs text-[#001162] bg-gradient-to-r from-[#FEC401] via-[#FFD700] to-[#E5AD00] flex items-center justify-center gap-1.5 select-none cursor-pointer shadow-md"
          >
            <span>Book Cab</span>
            <ArrowRight className="w-4 h-4 text-[#001162]" />
          </button>
        </div>
      </form>

      {/* Trust Micro-notes */}
      <div className="mt-4 pt-3 border-t border-white/15 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between text-[10px] sm:text-xs text-white/90 gap-1.5 sm:gap-2">
        <span className="flex items-center gap-1.5 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
          <span>Pre-booked allocation with zero driver cancellation</span>
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
          <span>Advance deposit after fleet verification</span>
        </span>
        <span className="hidden lg:flex items-center gap-1.5 text-[#FEC401] font-bold">
          <span>Prime Sedans, Innova Crysta &amp; Urbania</span>
        </span>
      </div>
    </div>
  );
};
