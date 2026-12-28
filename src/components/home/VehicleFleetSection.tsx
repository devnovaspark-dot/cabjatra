"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Users, Briefcase, ArrowRight } from "lucide-react";
import { VEHICLE_FLEET } from "@/data/vehicles";

const BEST_FOR_MAP: Record<string, string> = {
  hatchback: "Solo rides & quick city errands",
  sedan: "Couples, BBI airport & Puri trips",
  suv: "Small families & weekend getaways",
  "large-car": "Families of 6–7 & temple tours",
  "mini-bus": "Group tours, weddings & corporate",
};

export const VehicleFleetSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Hatchback", "Sedan", "SUV", "Large car", "Mini bus"];

  const filteredVehicles =
    activeCategory === "All"
      ? VEHICLE_FLEET
      : VEHICLE_FLEET.filter((v) => v.category === activeCategory);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F4F6F9] via-[#F2F5F2] to-[#FAF9F5] border-b border-slate-200/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FEC401]" />
              <span>Verified Commercial Fleet Showroom</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#000B3B] font-display tracking-tight leading-[1.1]">
              Choose Your Vehicle Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed max-w-xl">
              100% yellow-board commercial permits, functioning dual-zone AC, comprehensive passenger insurance, and verified drivers.
            </p>
          </div>

          {/* Refined Segmented Category Filter Pills */}
          <div className="grid grid-cols-3 lg:inline-flex items-center gap-1 p-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] w-full lg:w-auto self-start lg:self-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 lg:px-3.5 py-2 rounded-xl text-[11px] lg:text-xs font-bold transition-all duration-150 shrink-0 select-none cursor-pointer text-center whitespace-nowrap ${
                    isActive
                      ? "bg-[#000B3B] text-white shadow-[0_4px_12px_-4px_rgba(0,11,59,0.45)]"
                      : "text-slate-600 hover:text-[#000B3B] hover:bg-slate-100/80"
                  }`}
                >
                  {cat === "All" ? "All Fleet" : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Grid — Elevated Showroom Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 items-stretch">
          {filteredVehicles.map((vehicle) => {
            const compactModels = vehicle.models.replace(/, /g, " • ");
            const bestForKey = vehicle.category.toLowerCase().replace(/\s+/g, "-");
            const bestForText =
              BEST_FOR_MAP[vehicle.id] ??
              BEST_FOR_MAP[bestForKey] ??
              "Comfortable AC rides";

            return (
              <article
                key={vehicle.id}
                className="group rounded-2xl overflow-hidden flex flex-col justify-between bg-white border border-slate-200 hover:border-slate-300 shadow-sm transition-colors"
              >
                <div className="flex flex-col flex-1">
                  {/* Vehicle Image Frame */}
                  <div className="relative h-36 sm:h-44 w-full bg-gradient-to-b from-slate-50 to-slate-100 overflow-hidden border-b border-slate-100">
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.name} - ${vehicle.models}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover object-center"
                      priority={vehicle.id === "sedan" || vehicle.id === "hatchback"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 pointer-events-none" />

                    <span className="absolute top-3 left-3 bg-[#000B3B]/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/15 shadow-sm pointer-events-none z-10">
                      {vehicle.category}
                    </span>
                    {vehicle.tag && (
                      <span className="absolute top-3 right-3 bg-[#FEC401] text-[#000B3B] text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm pointer-events-none z-10">
                        {vehicle.tag}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex flex-col flex-1 gap-3">
                    <div className="space-y-1.5 flex-1">
                      <h3 className="text-lg font-extrabold font-display text-[#000B3B] leading-tight tracking-tight">
                        {vehicle.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium leading-snug">
                        {compactModels}
                      </p>
                      <p className="text-[11px] font-semibold text-[#02146B] pt-1 leading-snug">
                        Best for: <span className="text-slate-700 font-medium">{bestForText}</span>
                      </p>
                    </div>

                    {/* Specs Strip */}
                    <div className="grid grid-cols-3 divide-x divide-slate-200/80 py-2 px-1 bg-slate-50/90 rounded-xl border border-slate-200/75 text-[10.5px] text-slate-700 font-semibold text-center">
                      <span className="flex items-center justify-center gap-1 whitespace-nowrap px-1">
                        <Users className="w-3.5 h-3.5 text-[#000B3B] shrink-0" />
                        <span>{vehicle.passengers} Seats</span>
                      </span>
                      <span className="flex items-center justify-center gap-1 whitespace-nowrap px-1">
                        <Briefcase className="w-3.5 h-3.5 text-[#000B3B] shrink-0" />
                        <span>{vehicle.luggage} Bags</span>
                      </span>
                      <span className="flex items-center justify-center text-emerald-600 font-bold px-1">
                        AC
                      </span>
                    </div>
                  </div>
                </div>

                {/* Aligned Action Footer */}
                <div className="px-4 py-3.5 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 block leading-none">
                      Availability
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#000B3B] mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      24/7 Ready
                    </span>
                  </div>

                  <Link
                    href={`/book-cab?vehicle=${vehicle.id}`}
                    className="h-9 px-3.5 rounded-xl bg-[#000B3B] hover:bg-[#0B2270] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_-4px_rgba(0,11,59,0.4)] transition-all duration-150 group-hover:shadow-[0_6px_16px_-4px_rgba(0,11,59,0.5)]"
                  >
                    <span>Select</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FEC401] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
