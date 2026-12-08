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
    desc: "Drivers never cancel at the last minute. If a rare cancellation ever happens, CabJatra arranges an alternative cab within your timeframe.",
    tag: "0% Cancel",
    icon: ShieldCheck,
    iconBox: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tagStyle: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  },
  {
    num: "02",
    title: "Driver Waits As Per Your Booking",
    desc: "Our cab and driver wait patiently at your pickup point without rushing you—completely hassle-free.",
    tag: "Patient Wait",
    icon: Clock,
    iconBox: "bg-amber-50 text-amber-700 border-amber-200",
    tagStyle: "bg-amber-50 text-amber-800 border-amber-200/80",
  },
  {
    num: "03",
    title: "No Limited Time Pressure for Pickup",
    desc: "No strict countdown timers or driver walk-offs. Your pickup stays coordinated around your actual schedule.",
    tag: "No Time Limit",
    icon: Hourglass,
    iconBox: "bg-sky-50 text-sky-700 border-sky-200",
    tagStyle: "bg-sky-50 text-sky-800 border-sky-200/80",
  },
  {
    num: "04",
    title: "100% Working AC — No Excuses",
    desc: "We always turn on the air conditioning whenever required, front and back seats, with zero excuses.",
    tag: "AC Always On",
    icon: AirVent,
    iconBox: "bg-cyan-50 text-cyan-700 border-cyan-200",
    tagStyle: "bg-cyan-50 text-cyan-800 border-cyan-200/80",
  },
  {
    num: "05",
    title: "Neat, Clean Cab & Professional Drivers",
    desc: "Sanitized, well-maintained yellow-board cars driven by polite, trained, and background-verified chauffeurs.",
    tag: "Clean & Pro",
    icon: Sparkles,
    iconBox: "bg-indigo-50 text-indigo-700 border-indigo-200",
    tagStyle: "bg-indigo-50 text-indigo-800 border-indigo-200/80",
  },
];

export const WhyCabjatraSection: React.FC = () => {
  return (
    <section className="py-7 sm:py-9 bg-[#FAF9F5] border-b border-[#E5EAE5] relative overflow-hidden">
      {/* Subtle Ambient Background Accent */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#FEC401]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* LEFT COLUMN (7 cols): Editorial Heading + Clean Divided List */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#02146B] bg-white px-3 py-1 rounded-full border border-[#CBD5E1] shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FEC401]" />
                <span>Why CabJatra &bull; Better Than Ride-Hailing Apps</span>
              </div>
              <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] font-display tracking-tight leading-tight">
                How CabJatra Solves the Ride-App Problem
              </h2>
            </div>

            {/* Clean Editorial Divided Rows (Not Cards) */}
            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {WHY_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="py-2.5 px-2.5 -mx-2.5 rounded-xl hover:bg-white/85 transition-colors flex items-start justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-transform group-hover:scale-105 ${item.iconBox}`}
                      >
                        <Icon className="w-4 h-4" />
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
                        <p className="text-[11px] sm:text-xs text-[#475569] leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`hidden sm:inline-block shrink-0 text-[10px] font-bold px-2.5 py-0.5 rounded-full border mt-0.5 ${item.tagStyle}`}
                    >
                      {item.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Unobstructed Photo + Integrated Navy Guarantee Bar */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-[0_16px_40px_rgba(2,20,107,0.14)] border border-[#CBD5E1] bg-[#000B3B]">
              {/* Top Unobstructed Image (Zero text covering faces/cab) */}
              <div className="relative h-56 sm:h-[275px] w-full overflow-hidden">
                <Image
                  src="/images/Seasoned Highway Drivers.webp"
                  alt="CabJatra verified driver and clean AC commercial cab"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/45 via-transparent to-black/20 pointer-events-none" />

                <div className="relative z-10 p-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#000B3B]/80 backdrop-blur-md border border-[#FEC401]/40 text-[#FEC401] text-[10.5px] font-bold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Zero App-Cab Hassles</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold">
                    100% Commercial AC
                  </span>
                </div>
              </div>

              {/* Integrated Bottom Navy Guarantee Panel */}
              <div className="p-4 sm:p-5 bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#00082E] text-white space-y-3.5 border-t border-[#FEC401]/25">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#000B3B] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#FEC401] font-display">
                      Alternative Cab Backup Guarantee
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#E2E8F0]/90 leading-relaxed mt-0.5">
                      In case any cancellation ever happens, CabJatra arranges an alternative cab or taxi within your travel timeframe.
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/15 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold text-[#A7F3D0]">
                    Pre-Booked &bull; Zero Surge
                  </span>
                  <Link
                    href="/book-cab"
                    className="px-4 py-2 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 transition shrink-0"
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
