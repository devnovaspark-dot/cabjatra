"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  CalendarCheck2,
  Snowflake,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

const PROMISES = [
  {
    num: "01",
    tag: "0% Cancellation",
    title: "NO LAST-MINUTE CANCELLATIONS",
    desc: "If a rare cancellation occurs, Cabjatra arranges an alternative cab or taxi within the travel timeframe.",
    highlight: "Alternative cab arranged within your timeframe",
    image: "/images/Outstation highway corridors copy.webp",
    icon: ShieldCheck,
    darkTheme: false,
  },
  {
    num: "02",
    tag: "Zero Rush",
    title: "PATIENT DRIVER WAITING",
    desc: "Our cab and driver wait patiently according to your booking and pickup requirements.",
    highlight: "Dedicated standby without rushing you",
    image: "/images/Doorstep Luggage Assistance.webp",
    icon: Clock,
    darkTheme: false,
  },
  {
    num: "03",
    tag: "Your Schedule",
    title: "FLEXIBLE PICKUP TIMING",
    desc: "No unnecessary countdown pressure or rigid pickup cutoffs.",
    highlight: "Coordinated smoothly around your schedule",
    image: "/images/Hourly Cab & Driver Standby.webp",
    icon: CalendarCheck2,
    darkTheme: false,
  },
  {
    num: "04",
    tag: "AC Always On",
    title: "COMFORTABLE AC JOURNEYS",
    desc: "We always turn on the AC whenever required.",
    highlight: "Front & rear cabin cooling, zero excuses",
    image: "/images/Seasoned Highway Drivers.webp",
    icon: Snowflake,
    darkTheme: false,
  },
  {
    num: "05",
    tag: "Verified Fleet",
    title: "CLEAN CABS & PROFESSIONAL DRIVERS",
    desc: "Neat and clean vehicles with courteous, professional drivers.",
    highlight: "Sanitized interiors & background-verified chauffeurs",
    image: "/images/banner copy 7.webp",
    icon: UserCheck,
    darkTheme: true,
  },
];

export const WhyCabjatraSection: React.FC = () => {
  return (
    <section
      id="why-cabjatra"
      aria-label="Why CabJatra"
      className="bg-[#FAF9F5] text-[#0F172A] border-b border-[#E2E8F0] overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
        {/* Centered Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#02146B] bg-white px-3.5 py-1 rounded-full border border-[#CBD5E1] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#FEC401]" />
            <span>WHY CABJATRA</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black font-display text-[#000B3B] tracking-tight leading-[1.08]">
            A Better Journey Starts Before You Travel.
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            Pre-booked yellow-board cabs. Reliable drivers. Comfortable journeys across Odisha.
          </p>
        </div>

        {/* React Bits ScrollStack — Clean Stacked Cards */}
        <ScrollStack
          useWindowScroll
          stackPosition={98}
          itemDistance={40}
          itemStackDistance={14}
          itemScale={0.04}
          baseScale={0.86}
          dimAmount={0.14}
          tiltAmount={1.6}
          holdDistance={80}
          smoothScroll={false}
        >
          {PROMISES.map((item) => {
            const Icon = item.icon;
            const isDark = item.darkTheme;
            return (
              <ScrollStackItem
                key={item.num}
                itemClassName={`!h-auto md:!h-[18rem] border ${
                  isDark
                    ? "!bg-[#000B3B] !text-white border-[#02146B]"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 h-full group">
                  {/* Left: Clean Editorial Copy */}
                  <div
                    className={`md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4 relative overflow-hidden ${
                      isDark
                        ? "bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#00082E]"
                        : "bg-white"
                    }`}
                  >
                    {/* Big Background Numeral Watermark */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:block absolute right-6 bottom-2 text-[92px] leading-none font-black font-display pointer-events-none select-none ${
                        isDark ? "text-white/[0.06]" : "text-[#02146B]/[0.045]"
                      }`}
                    >
                      {item.num}
                    </span>

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                            isDark
                              ? "bg-[#FEC401] text-[#000B3B]"
                              : "bg-gradient-to-br from-[#02146B] to-[#000B3B] text-[#FEC401]"
                          }`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={2.2} />
                        </div>
                        <span
                          className={`text-[10.5px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                            isDark
                              ? "bg-white/10 text-[#FEC401] border-white/15"
                              : "bg-[#FAF9F5] text-[#02146B] border-[#E2E8F0]"
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <span
                        className={`text-sm font-black font-display px-2.5 py-1 rounded-lg ${
                          isDark
                            ? "bg-white/10 text-[#FEC401] border border-[#FEC401]/35"
                            : "bg-[#F1F5F9] text-[#02146B]"
                        }`}
                      >
                        {item.num}
                      </span>
                    </div>

                    <div className="relative z-10 space-y-1.5">
                      <h3
                        className={`text-base sm:text-xl font-black uppercase tracking-wide font-display leading-snug ${
                          isDark ? "text-white" : "text-[#000B3B]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isDark ? "text-[#E2E8F0]/90" : "text-[#475569]"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>

                    {/* Clean Bottom Highlight */}
                    <div
                      className={`relative z-10 pt-2.5 border-t flex items-center gap-2 ${
                        isDark ? "border-white/15" : "border-[#F1F5F9]"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span
                        className={`text-xs font-semibold ${
                          isDark ? "text-[#A7F3D0]" : "text-[#02146B]"
                        }`}
                      >
                        {item.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Right: Crisp Framed Photo */}
                  <div
                    className={`md:col-span-5 p-2.5 sm:p-3 flex ${
                      isDark ? "bg-[#00082E]" : "bg-white"
                    }`}
                  >
                    <div className="relative h-44 md:h-full w-full rounded-2xl overflow-hidden bg-[#000B3B]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                          item.num === "04" ? "object-top" : "object-center"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </ScrollStackItem>
            );
          })}
        </ScrollStack>
      </div>

      {/* FINAL BRAND PROMISE — ELEVATED NAVY CARD */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 pt-2">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#000B3B] via-[#02146B] to-[#00082E] text-white border border-[#FEC401]/35 shadow-[0_20px_50px_rgba(0,11,59,0.2)] p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Subtle Top-Right Gold Ambient Glow */}
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-72 h-72 bg-[#FEC401]/12 rounded-full blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#FEC401] bg-white/10 px-3 py-1 rounded-full border border-white/15">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>100% Yellow-Board AC Fleet</span>
            </div>

            <h3 className="text-xl sm:text-3xl font-black font-display tracking-tight leading-tight text-white">
              Your Ride. Your Time. Your Peace of Mind.
            </h3>
            <p className="text-xs sm:text-sm text-[#E2E8F0]/85 leading-relaxed">
              Travel across Odisha with a service designed around your comfort.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/book-cab"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#FEC401] hover:brightness-105 text-[#000B3B] font-black text-xs sm:text-sm uppercase tracking-[0.16em] transition-all duration-200 shadow-[0_8px_24px_rgba(254,196,1,0.3)]"
            >
              <span>Plan Your Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
