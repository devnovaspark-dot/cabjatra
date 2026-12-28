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
  Send,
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

function shortPlaceLabel(value: string): string {
  const map: Record<string, string> = {
    "Puri (Jagannath Temple / Beach)": "Puri",
    "Konark (Sun Temple / Marine Drive)": "Konark",
    "Bhubaneswar (Local / BBI Airport)": "Bhubaneswar",
    "Kataka (Cuttack / High Court)": "Kataka (Cuttack)",
    "Chilika Lake (Satapada)": "Chilika Lake",
    "Dhauli & Khandagiri Caves": "Dhauli Caves",
    "Gopalpur-on-Sea": "Gopalpur",
    Kataka: "Kataka (Cuttack)",
  };
  return map[value] ?? value;
}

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
    { id: "hourly", label: "By hour", sub: "4–12 hrs", icon: Clock, defaultSub: "8 Hours / 80 Km" },
    { id: "daily", label: "By day", sub: "1–3 days", icon: Calendar, defaultSub: "1 Day / 250 Km" },
    { id: "transfer", label: "Transfer", sub: "Airport", icon: Send, defaultSub: "Airport Pickup / Drop" },
    { id: "outstation", label: "Outstation", sub: "Intercity", icon: MapPin, defaultSub: "One-Way" },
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
    <div className="w-full bg-[#000B3B] rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white relative shadow-[0_12px_32px_-12px_rgba(15,23,42,0.28)] border border-white/10">
      {/* 4 Purpose Tabs (Full Width, Compact Height) */}
      <div className="mb-4 space-y-1.5">
        <p className="text-[11px] font-medium text-[#FEC401] px-1">
          Please choose an option
        </p>
        <div
          role="tablist"
          aria-label="Booking type"
          className="relative z-10 grid grid-cols-4 gap-1.5 sm:gap-2 p-1.5 bg-white rounded-2xl w-full"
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
                className={`py-2 px-1 sm:py-2.5 sm:px-3 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 select-none cursor-pointer transition-colors border-2 ${
                  isActive
                    ? "bg-[#000B3B] text-white border-[#FEC401]"
                    : "bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#000B3B] border-[#FEC401]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#FEC401]" : "text-[#000B3B]"
                  }`}
                  strokeWidth={1.75}
                />
                <span className="text-[11px] sm:text-xs font-semibold leading-tight whitespace-nowrap">
                  {tab.label}
                </span>
                <span
                  className={`text-[9.5px] sm:text-[11px] font-normal leading-tight whitespace-nowrap ${
                    isActive ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>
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
                  {shortPlaceLabel(city)}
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
                  {shortPlaceLabel(dest)}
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
            className="w-full h-11 rounded-xl font-semibold text-xs text-[#000B3B] bg-[#FEC401] hover:bg-[#eab308] flex items-center justify-center gap-1.5 select-none cursor-pointer transition-colors"
          >
            <span>Book Cab</span>
            <ArrowRight className="w-4 h-4 text-[#000B3B]" />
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
