"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Calendar,
  Clock,
  Compass,
  Plane,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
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

export const QuickBookingWidget: React.FC = () => {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<"hourly" | "daily" | "transfer" | "outstation">("hourly");
  const [subOption, setSubOption] = useState("8 Hours / 80 Km");
  const [pickupCity, setPickupCity] = useState("Bhubaneswar");
  const [dropLocation, setDropLocation] = useState("Puri (Jagannath Temple / Beach)");
  const [pickupDate, setPickupDate] = useState(() => getTodayDate());
  const [pickupTime, setPickupTime] = useState("09:00");

  const handleStartBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      service: serviceType,
      from: pickupCity,
      to: dropLocation,
      pkg: subOption,
      date: pickupDate,
      time: pickupTime,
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

  return (
    <div className="w-full card-skeuo-dark rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white transition-all duration-300 relative overflow-hidden shadow-2xl border border-[#FEC401]/30">
      {/* Top Amber Corner Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#FEC401]/12 rounded-full blur-3xl pointer-events-none" />

      {/* 4 Purpose Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-black/50 rounded-xl sm:rounded-2xl mb-3 border border-white/15">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = serviceType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setServiceType(tab.id);
                setSubOption(tab.defaultSub);
              }}
              className={`py-2.5 px-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 select-none cursor-pointer ${
                isActive
                  ? "btn-skeuo-gold text-[#001162] font-bold shadow-sm"
                  : "text-white/85 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-[#001162]" : "text-[#FEC401]"}`} />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-option Quick Pills (4h/8h/12h, 1d/2d/3d, Airport/Station, One-Way/Round) */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FEC401]">
          Option:
        </span>
        {subOptionsMap[serviceType].map((opt) => {
          const active = subOption === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSubOption(opt.value)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer border ${
                active
                  ? "bg-[#FEC401] text-[#001162] border-[#FEC401]"
                  : "bg-white/10 text-white/85 border-white/15 hover:bg-white/20"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Simple 4-Column Form: City | Destination | Date & Time | Book CTA */}
      <form onSubmit={handleStartBooking} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
        {/* 1. City Dropdown */}
        <div className="space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>Select City</span>
          </label>
          <select
            value={pickupCity}
            onChange={(e) => setPickupCity(e.target.value)}
            className="w-full h-11 px-3 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
          >
            <option value="Bhubaneswar">Bhubaneswar</option>
            <option value="Kataka">Kataka (Cuttack)</option>
            <option value="Puri">Puri</option>
          </select>
        </div>

        {/* 2. Destination Dropdown */}
        <div className="space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>Destination</span>
          </label>
          <select
            value={dropLocation}
            onChange={(e) => setDropLocation(e.target.value)}
            className="w-full h-11 px-3 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
          >
            {DESTINATION_OPTIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Date & Time */}
        <div className="space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>Date &amp; Time</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full h-11 px-2 rounded-xl border border-white/20 bg-white text-[11px] font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
              required
            />
            <input
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full h-11 px-2 rounded-xl border border-white/20 bg-white text-[11px] font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] cursor-pointer"
              required
            />
          </div>
        </div>

        {/* 4. CTA */}
        <div className="flex flex-col justify-end">
          <button
            type="submit"
            className="w-full h-11 rounded-xl font-bold text-xs text-[#001162] btn-skeuo-gold flex items-center justify-center gap-2 group select-none cursor-pointer"
          >
            <span>Check Fare &amp; Book</span>
            <ArrowRight className="w-4 h-4 text-[#001162] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>

      {/* Trust Micro-notes */}
      <div className="mt-3.5 pt-3 border-t border-white/15 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between text-[10px] sm:text-xs text-white/90 gap-1.5 sm:gap-2">
        <span className="flex items-center gap-1.5 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
          <span>Pre-booked allocation with zero driver cancellation</span>
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
          <span>Only 10% advance deposit after fleet verification</span>
        </span>
        <span className="hidden lg:flex items-center gap-1.5 text-[#FEC401] font-bold">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>Prime Sedans, Innova Crysta &amp; Urbania</span>
        </span>
      </div>
    </div>
  );
};
