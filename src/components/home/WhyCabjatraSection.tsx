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
} from "lucide-react";

const WHY_POINTS = [
  {
    title: "No Last-Minute Driver Cancellation",
    desc: "Drivers never cancel at the last minute. If a rare cancellation ever happens, CabJatra arranges an alternative cab within your travel timeframe.",
    tag: "0% Cancel",
    icon: ShieldCheck,
  },
  {
    title: "Driver Waits As Per Your Booking",
    desc: "Our cab and driver wait patiently at your pickup point without rushing you—completely hassle-free.",
    tag: "Patient Wait",
    icon: Clock,
  },
  {
    title: "No Limited Time Pressure for Pickup",
    desc: "No strict countdown timers or driver walk-offs. Your pickup is coordinated around your schedule.",
    tag: "No Time Limit",
    icon: Hourglass,
  },
  {
    title: "100% Working AC — No Excuses",
    desc: "We always turn on the air conditioning whenever required, front and back seats, with zero excuses.",
    tag: "AC Always On",
    icon: AirVent,
  },
  {
    title: "Neat, Clean Cab & Professional Drivers",
    desc: "Sanitized, well-maintained yellow-board cars driven by polite, trained, and verified chauffeurs.",
    tag: "Clean & Pro",
    icon: Sparkles,
  },
];

export const WhyCabjatraSection: React.FC = () => {
  return (
    <section className="py-7 sm:py-10 bg-[#FAF9F5] border-b border-[#E5EAE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* LEFT COLUMN (7 cols): Editorial Heading + Clean Divided Guarantee List (No Cards) */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#02146B] bg-[#F1F5F9] px-3 py-1 rounded-full border border-[#CBD5E1] mb-2">
                Why CabJatra • Better Than Ride-Hailing Apps
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display tracking-tight leading-tight">
                How CabJatra Solves the Ride-App Problem
              </h2>
            </div>

            {/* Clean Divided List (Not Boxed Cards) */}
            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {WHY_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-2.5 sm:py-3 flex items-start justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#02146B] text-[#FEC401] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-[#0F172A] font-display leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#475569] leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span className="hidden sm:inline-block shrink-0 text-[10px] font-bold text-[#02146B] bg-white px-2.5 py-1 rounded-full border border-[#CBD5E1] mt-0.5">
                      {item.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Single-Window Visual Stage + Backup Guarantee Strip */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="relative h-64 sm:h-[340px] w-full rounded-2xl overflow-hidden shadow-xl border border-[#CBD5E1]">
              <Image
                src="/images/Seasoned Highway Drivers.webp"
                alt="CabJatra verified driver and clean AC commercial cab"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/90 via-[#000B3B]/20 to-transparent" />

              {/* Bottom Overlay Strip */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FEC401] text-[#000B3B] flex items-center justify-center shrink-0 mt-0.5">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#FEC401]">
                      Alternative Cab Backup Guarantee
                    </div>
                    <p className="text-[11px] text-white/90 leading-snug mt-0.5">
                      If a cancellation ever occurs, we immediately arrange an alternative cab within your travel timeframe.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Action Bar */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[11px] sm:text-xs font-semibold text-[#475569]">
                100% Yellow-Board AC Fleet &bull; Zero Surge
              </span>
              <Link
                href="/book-cab"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 transition shrink-0"
              >
                <span>Book a Guaranteed Cab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
