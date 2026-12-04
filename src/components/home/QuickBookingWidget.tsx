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

export const QuickBookingWidget: React.FC = () => {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<"hourly" | "daily" | "transfer" | "outstation">("hourly");
  const [pickupCity, setPickupCity] = useState("Bhubaneswar");
  const [dropLocation, setDropLocation] = useState("8 Hours / 80 Km");
  const [pickupDate, setPickupDate] = useState(() => getTodayDate());
  const [pickupTime, setPickupTime] = useState("09:00");
  const [inputError, setInputError] = useState("");

  const handleStartBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceType === "outstation" && !dropLocation.trim()) {
      setInputError("Please specify your destination");
      return;
    }
    setInputError("");
    const query = new URLSearchParams({
      service: serviceType,
      from: pickupCity,
      to: dropLocation,
      date: pickupDate,
      time: pickupTime,
    });
    router.push(`/book-cab?${query.toString()}`);
  };

  const tabs = [
    { id: "hourly", label: "Hire by the Hour", icon: Clock, defaultDrop: "8 Hours / 80 Km" },
    { id: "daily", label: "Hire by the Day", icon: Calendar, defaultDrop: "1 Day / 250 Km" },
    { id: "transfer", label: "Transfers", icon: Plane, defaultDrop: "Airport Pickup / Drop" },
    { id: "outstation", label: "Outstation", icon: Compass, defaultDrop: "Puri Jagannath Temple" },
  ] as const;

  return (
    <div className="w-full card-skeuo-dark rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 text-white transition-all duration-300 relative overflow-hidden group shadow-2xl border border-[#FEC401]/25">
      {/* Top Amber Corner Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FEC401]/12 rounded-full blur-3xl pointer-events-none" />

      {/* 4 Purpose Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-black/50 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 border border-white/15 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = serviceType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setServiceType(tab.id);
                setDropLocation(tab.defaultDrop);
                setInputError("");
              }}
              className={`relative py-2.5 sm:py-3 px-2 sm:px-3 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 select-none cursor-pointer ${
                isActive
                  ? "btn-skeuo-gold text-[#001162] font-bold scale-[1.01]"
                  : "text-white/85 hover:text-white hover:bg-white/10 active:scale-98"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? "text-[#001162]" : "text-[#FEC401]"}`} />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Booking Form Fields */}
      <form onSubmit={handleStartBooking} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* City Dropdown */}
        <div className="space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>Select City</span>
          </label>
          <select
            value={pickupCity}
            onChange={(e) => setPickupCity(e.target.value)}
            className="w-full h-11 sm:h-12 px-3 sm:px-3.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all cursor-pointer"
          >
            <option value="Bhubaneswar">Bhubaneswar</option>
            <option value="Kataka">Kataka (Cuttack)</option>
            <option value="Puri">Puri</option>
          </select>
        </div>

        {/* Package / Destination */}
        <div className="space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>
              {serviceType === "hourly"
                ? "Hourly Package"
                : serviceType === "daily"
                ? "Daily Package"
                : serviceType === "transfer"
                ? "Transfer Option"
                : "Destination"}
            </span>
          </label>
          {serviceType === "hourly" ? (
            <select
              value={dropLocation}
              onChange={(e) => setDropLocation(e.target.value)}
              className="w-full h-11 sm:h-12 px-3 sm:px-3.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all cursor-pointer"
            >
              <option value="4 Hours / 40 Km">4 hours (40 km)</option>
              <option value="8 Hours / 80 Km">8 hours (80 km)</option>
              <option value="12 Hours / 120 Km">12 hours (120 km)</option>
            </select>
          ) : serviceType === "daily" ? (
            <select
              value={dropLocation}
              onChange={(e) => setDropLocation(e.target.value)}
              className="w-full h-11 sm:h-12 px-3 sm:px-3.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all cursor-pointer"
            >
              <option value="1 Day / 250 Km">1 day (250 km)</option>
              <option value="2 Days / 500 Km">2 days (500 km)</option>
              <option value="3 Days / 750 Km">3 days (750 km)</option>
            </select>
          ) : serviceType === "transfer" ? (
            <select
              value={dropLocation}
              onChange={(e) => setDropLocation(e.target.value)}
              className="w-full h-11 sm:h-12 px-3 sm:px-3.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all cursor-pointer"
            >
              <option value="Airport Pickup / Drop">Airport pickup / drop</option>
              <option value="Railway Station Pickup / Drop">Railway station pickup / drop</option>
            </select>
          ) : (
            <input
              type="text"
              value={dropLocation}
              onChange={(e) => {
                setDropLocation(e.target.value);
                if (inputError) setInputError("");
              }}
              placeholder="e.g. Puri, Konark, Chilika"
              className="w-full h-11 sm:h-12 px-3 sm:px-3.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all placeholder:text-[#667575]/70"
              required
            />
          )}
          {inputError && <p className="text-[10px] text-amber-300 font-semibold">{inputError}</p>}
        </div>

        {/* Pickup Date & Time */}
        <div className="space-y-1">
          <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF9F5] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#FEC401]" />
            <span>Date &amp; Pickup Time</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full h-11 sm:h-12 px-2 sm:px-2.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all cursor-pointer"
              required
            />
            <input
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full h-11 sm:h-12 px-2 sm:px-2.5 rounded-xl border border-white/20 bg-white text-xs font-bold text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FEC401] transition-all cursor-pointer"
              required
            />
          </div>
        </div>

        {/* Search CTA Button */}
        <div className="space-y-1 flex flex-col justify-end">
          <button
            type="submit"
            className="w-full h-11 sm:h-12 rounded-xl font-bold text-xs text-[#001162] btn-skeuo-gold flex items-center justify-center gap-2 group select-none cursor-pointer"
          >
            <span>Check Fare &amp; Book</span>
            <ArrowRight className="w-4 h-4 text-[#001162] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>

      {/* Trust Micro-notes */}
      <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-white/15 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between text-[10px] sm:text-xs text-white/90 gap-1.5 sm:gap-2">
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
