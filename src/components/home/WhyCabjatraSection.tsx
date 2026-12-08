"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  CalendarCheck2,
  Snowflake,
  UserCheck,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const WHY_POINTS = [
  {
    num: "01",
    title: "No Last-Minute Driver Cancellation",
    desc: "Drivers never cancel at the last minute. If a rare cancellation ever happens, CabJatra arranges an alternative cab within your timeframe.",
    tag: "0% Cancel",
    icon: ShieldCheck,
    iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-emerald-500/25",
    tagStyle: "bg-emerald-50 text-emerald-800 border-emerald-200",
    hoverBorder: "hover:border-emerald-300",
  },
  {
    num: "02",
    title: "Driver Waits As Per Your Booking",
    desc: "Our cab and driver wait patiently at your pickup point without rushing you—completely hassle-free.",
    tag: "Patient Wait",
    icon: Clock,
    iconBg: "bg-gradient-to-br from-amber-400 to-amber-600 text-[#000B3B] shadow-amber-500/25",
    tagStyle: "bg-amber-50 text-amber-800 border-amber-200",
    hoverBorder: "hover:border-amber-300",
  },
  {
    num: "03",
    title: "No Limited Time Pressure for Pickup",
    desc: "No strict countdown timers or driver walk-offs. Your pickup stays coordinated around your actual schedule.",
    tag: "No Time Limit",
    icon: CalendarCheck2,
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-sky-500/25",
    tagStyle: "bg-sky-50 text-sky-800 border-sky-200",
    hoverBorder: "hover:border-sky-300",
  },
  {
    num: "04",
    title: "100% Working AC — No Excuses",
    desc: "We always turn on the air conditioning whenever required, front and back seats, with zero excuses.",
    tag: "AC Always On",
    icon: Snowflake,
    iconBg: "bg-gradient-to-br from-cyan-500 to-teal-700 text-white shadow-cyan-500/25",
    tagStyle: "bg-cyan-50 text-cyan-800 border-cyan-200",
    hoverBorder: "hover:border-cyan-300",
  },
  {
    num: "05",
    title: "Neat, Clean Cab & Professional Drivers",
    desc: "Sanitized, well-maintained yellow-board cars driven by polite, trained, and background-verified chauffeurs.",
    tag: "Clean & Pro",
    icon: UserCheck,
    iconBg: "bg-gradient-to-br from-[#02146B] to-[#000B3B] text-[#FEC401] shadow-[#02146B]/25",
    tagStyle: "bg-[#F1F5F9] text-[#02146B] border-[#CBD5E1]",
    hoverBorder: "hover:border-[#02146B]/40",
  },
];

export const WhyCabjatraSection: React.FC = () => {
  return (
    <section className="py-7 sm:py-9 bg-[#FAF9F5] border-b border-[#E5EAE5] relative overflow-hidden">
      {/* Subtle Ambient Background Glow */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#FEC401]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT COLUMN (7 cols): Heading + 5 Sleek Compact Micro-Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#02146B] bg-white px-3 py-1 rounded-full border border-[#CBD5E1] shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FEC401]" />
                <span>Why CabJatra &bull; Better Than Ride-Hailing Apps</span>
              </div>
              <h2 className="text-2xl sm:text-[30px] font-extrabold text-[#0F172A] font-display tracking-tight leading-tight">
                How CabJatra Solves the Ride-App Problem
              </h2>
            </div>

            {/* 5 Compact Elevated Micro-Cards */}
            <div className="space-y-2.5">
              {WHY_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className={`rounded-2xl p-3 sm:px-4 sm:py-3 bg-white border border-[#E2E8F0] shadow-[0_2px_12px_rgba(2,20,107,0.04)] hover:shadow-[0_10px_24px_rgba(2,20,107,0.09)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-3 group ${item.hoverBorder}`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md transition-transform duration-200 group-hover:scale-105 ${item.iconBg}`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black text-[#94A3B8] tracking-wider">
                            {item.num}
                          </span>
                          <h3 className="text-xs sm:text-sm font-extrabold text-[#0F172A] font-display leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#475569] leading-snug mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`hidden sm:inline-flex shrink-0 text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${item.tagStyle}`}
                    >
                      {item.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Unobstructed Photo + Integrated Navy Guarantee Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl overflow-hidden shadow-[0_20px_45px_rgba(2,20,107,0.16)] border-2 border-[#FEC401]/35 bg-[#000B3B] flex flex-col justify-between">
              {/* Top Unobstructed Image */}
              <div className="relative h-56 sm:h-[265px] w-full overflow-hidden shrink-0">
                <Image
                  src="/images/Seasoned Highway Drivers.webp"
                  alt="CabJatra verified driver and clean AC commercial cab"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/60 via-transparent to-black/25 pointer-events-none" />

                <div className="relative z-10 p-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#000B3B]/85 backdrop-blur-md border border-[#FEC401]/50 text-[#FEC401] text-[10.5px] font-bold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Zero App-Cab Hassles</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold">
                    100% Commercial AC
                  </span>
                </div>
              </div>

              {/* Integrated Bottom Navy Guarantee Panel */}
              <div className="p-4 sm:p-5 bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#00082E] text-white space-y-3.5 flex-1 flex flex-col justify-between border-t border-[#FEC401]/25">
                <div className="p-3.5 rounded-2xl bg-white/[0.07] border border-white/15 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#000B3B] flex items-center justify-center shrink-0 shadow-md">
                    <RefreshCw className="w-5 h-5" strokeWidth={2.3} />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#FEC401] font-display">
                      Alternative Cab Backup Guarantee
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#E2E8F0]/90 leading-relaxed mt-0.5">
                      In case any cancellation ever happens, CabJatra arranges an alternative cab or taxi within your travel timeframe so your plan never stops.
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/15 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold text-[#A7F3D0]">
                    Pre-Booked &bull; Zero Surge
                  </span>
                  <Link
                    href="/book-cab"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(254,196,1,0.35)] hover:brightness-105 transition shrink-0"
                  >
                    <span>Book a Guaranteed Cab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
