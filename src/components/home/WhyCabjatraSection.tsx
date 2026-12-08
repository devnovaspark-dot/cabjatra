"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  Hourglass,
  AirVent,
  Sparkles,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const WHY_POINTS = [
  {
    num: "01",
    title: "No Last-Minute Driver Cancellation",
    desc: "Drivers never cancel your ride at the last minute. Your car and driver are fixed in advance before your journey begins.",
    highlight: "Alternative cab arranged within your timeframe if ever needed",
    icon: ShieldCheck,
    accentBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pillText: "0% Cancellation",
  },
  {
    num: "02",
    title: "Driver Waits As Per Your Booking",
    desc: "Our cab and driver wait patiently at your pickup point without rushing you or leaving early—completely hassle-free.",
    highlight: "Patient standby for airport, station & family pickups",
    icon: Clock,
    accentBg: "bg-amber-50 text-amber-800 border-amber-200",
    pillText: "No Hassle Waiting",
  },
  {
    num: "03",
    title: "No Limited Time Pressure for Pickup",
    desc: "No countdown stress or sudden driver walk-offs. Your pickup is coordinated around your actual schedule.",
    highlight: "Flexible pickup coordination via 24/7 dispatch desk",
    icon: Hourglass,
    accentBg: "bg-sky-50 text-sky-800 border-sky-200",
    pillText: "Flexible Pickup",
  },
  {
    num: "04",
    title: "100% Working AC — No Excuses",
    desc: "We always turn on the air conditioning whenever required—front and rear cabin—without turning it off to save fuel.",
    highlight: "Chilled AC guaranteed on every city & highway ride",
    icon: AirVent,
    accentBg: "bg-cyan-50 text-cyan-800 border-cyan-200",
    pillText: "AC Always On",
  },
  {
    num: "05",
    title: "Neat, Clean Cab & Professional Drivers",
    desc: "Every vehicle is cleaned before dispatch and driven by a polite, uniformed, and background-verified professional chauffeur.",
    highlight: "Sanitized interiors & courteous local highway drivers",
    icon: Sparkles,
    accentBg: "bg-indigo-50 text-indigo-800 border-indigo-200",
    pillText: "Clean & Verified",
  },
];

export const WhyCabjatraSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 bg-[#FAF9F5] border-b border-[#E5EAE5] relative overflow-hidden">
      {/* Subtle Ambient Background Accents */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#FEC401]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-[#02146B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 sm:mb-9 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#02146B] mb-2 bg-[#F1F5F9] px-3 py-1 rounded-full border border-[#CBD5E1]">
              <span>Why CabJatra • Better Than Ride-Hailing Apps</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] font-display tracking-tight">
              How CabJatra Solves the Ride-App Problem
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
              No last-minute driver refusals, no AC excuses, and no rushed pickup timers—just dependable pre-booked travel across Odisha.
            </p>
          </div>

          <Link
            href="/book-cab"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#02146B] hover:text-[#000B3B] hover:underline shrink-0 group"
          >
            <span>Book a Guaranteed Cab</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* 12-Column Editorial Layout: Left Visual Showcase + Right 5-Point Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT COLUMN (5 cols): Visual Brand Card + Backup Guarantee */}
          <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-gradient-to-b from-[#000B3B] via-[#02146B] to-[#00082E] text-white border border-[#FEC401]/30 shadow-2xl flex flex-col justify-between">
            {/* Top Crisp Photo Window */}
            <div className="relative h-52 sm:h-60 w-full overflow-hidden shrink-0">
              <Image
                src="/images/No Cancelling.webp"
                alt="CabJatra verified driver and clean commercial AC cab"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B] via-transparent to-black/25 pointer-events-none" />

              <div className="relative z-10 p-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[#FEC401] text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Pre-Booked Certainty</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#10B981]/20 backdrop-blur-md border border-[#10B981]/40 text-[#A7F3D0] text-[10px] font-bold">
                  100% Commercial AC
                </span>
              </div>
            </div>

            {/* Middle Content & Backup Cab Guarantee Graphic */}
            <div className="p-5 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white leading-snug">
                  A Cab &amp; Driver You Can Actually Count On
                </h3>
                <p className="text-xs sm:text-sm text-[#E2E8F0]/85 leading-relaxed">
                  Unlike app-based cabs where drivers cancel after seeing your destination or switch off the AC, CabJatra assigns a dedicated yellow-board vehicle and verified chauffeur ahead of time.
                </p>

                {/* Backup Cab Guarantee Callout */}
                <div className="p-3.5 rounded-2xl bg-white/[0.07] border border-[#FEC401]/30 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FEC401] text-[#000B3B] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#FEC401]">
                      Alternative Cab Backup Guarantee
                    </div>
                    <p className="text-[11px] text-white/85 mt-0.5 leading-relaxed">
                      In case any cancellation ever occurs, CabJatra arranges an alternative cab or taxi within your travel timeframe so your plan never stops.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Action & Strip */}
              <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[11px] text-[#A7F3D0] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>Zero Surge &bull; 24/7 Human Desk</span>
                </div>
                <Link
                  href="/book-cab"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 transition"
                >
                  <span>Reserve Your Cab</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): 5 Structured Promise Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_POINTS.map((item, idx) => {
              const Icon = item.icon;
              const isFullWidth = idx === WHY_POINTS.length - 1;
              return (
                <div
                  key={item.num}
                  className={`rounded-2xl p-4 sm:p-5 bg-white border border-[#D8E0D8] shadow-[0_4px_16px_rgba(2,20,107,0.05)] hover:shadow-[0_12px_28px_rgba(2,20,107,0.1)] hover:border-[#FEC401]/70 transition-all duration-200 flex flex-col justify-between gap-3 ${
                    isFullWidth ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#02146B] text-[#FEC401] flex items-center justify-center shrink-0 shadow-xs">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-black text-[#94A3B8] tracking-widest">
                          {item.num}
                        </span>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.accentBg}`}
                      >
                        {item.pillText}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A] font-display leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#F1F5F9] flex items-center gap-1.5 text-[11px] font-semibold text-[#02146B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                    <span>{item.highlight}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
