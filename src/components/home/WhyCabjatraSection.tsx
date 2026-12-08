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
  CheckCircle2,
} from "lucide-react";

const WHY_POINTS = [
  {
    title: "No Last-Minute Cancellation by Driver",
    desc: "In case cancellation is done, CabJatra will provide an alternative cab or taxi in your travel timeframe.",
    icon: ShieldCheck,
  },
  {
    title: "Driver Will Wait As Per Your Booking",
    desc: "Our cab and driver will wait patiently in case they have to wait for your pickup. No hassle.",
    icon: Clock,
  },
  {
    title: "No Limited Time for Pickup",
    desc: "No rush or strict pickup countdown—our driver waits patiently as per your booking.",
    icon: CalendarCheck2,
  },
  {
    title: "100% Working AC",
    desc: "We always turn on AC when required, no excuse.",
    icon: Snowflake,
  },
  {
    title: "Neat & Clean Cab with Professional Driver",
    desc: "Neat and clean cab with courteous, professional drivers on every ride.",
    icon: UserCheck,
  },
];

export const WhyCabjatraSection: React.FC = () => {
  return (
    <section className="py-7 sm:py-9 bg-[#FAF9F5] border-b border-[#E5EAE5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7 space-y-1.5">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#02146B] bg-white px-3.5 py-1 rounded-full border border-[#CBD5E1] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#FEC401]" />
            <span>Why CabJatra</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display tracking-tight">
            How CabJatra Solves the Ola &amp; Uber Problem
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* LEFT COLUMN (6 cols): 5 Clean, Ultra-Readable Cards */}
          <div className="lg:col-span-6 space-y-2.5">
            {WHY_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl px-4 py-3 bg-white border border-[#E2E8F0] shadow-[0_2px_10px_rgba(2,20,107,0.04)] hover:shadow-[0_10px_24px_rgba(2,20,107,0.09)] hover:border-[#FEC401] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#02146B] to-[#000B3B] text-[#FEC401] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-200">
                    <Icon className="w-5 h-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#0F172A] font-display leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#475569] leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN (6 cols): Wide Landscape Frame so Driver & Both Passengers Fit Uncropped */}
          <div className="lg:col-span-6">
            <div className="w-full rounded-3xl overflow-hidden shadow-[0_20px_45px_rgba(2,20,107,0.15)] border border-[#02146B]/20 bg-[#000B3B]">
              {/* Wide 16:10 Landscape Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/Seasoned Highway Drivers.webp"
                  alt="CabJatra verified driver and passengers inside a clean AC commercial cab"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/40 via-transparent to-black/15 pointer-events-none" />

                <div className="relative z-10 p-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#000B3B]/85 backdrop-blur-md border border-[#FEC401]/50 text-[#FEC401] text-[11px] font-bold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Pre-Booked Guarantee</span>
                  </span>
                </div>
              </div>

              {/* Sleek Integrated Navy Action Bar */}
              <div className="px-5 py-4 bg-gradient-to-r from-[#000B3B] via-[#02146B] to-[#00082E] text-white border-t border-[#FEC401]/25 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs font-semibold text-[#E2E8F0]">
                  <span className="inline-flex items-center gap-1.5 text-[#A7F3D0]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>100% Commercial AC</span>
                  </span>
                  <span className="text-white/30">&bull;</span>
                  <span>Zero Surge</span>
                </div>

                <Link
                  href="/book-cab"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] font-extrabold text-xs sm:text-[13px] inline-flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(254,196,1,0.35)] hover:brightness-105 transition shrink-0"
                >
                  <span>Book a Guaranteed Cab</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
