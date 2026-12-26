"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Users, Briefcase, ArrowRight, Sparkles } from "lucide-react";
import { VEHICLE_FLEET } from "@/data/vehicles";

export const VehicleFleetSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Hatchback", "Sedan", "SUV", "Large car", "Mini bus"];

  const filteredVehicles = activeCategory === "All"
    ? VEHICLE_FLEET
    : VEHICLE_FLEET.filter((v) => v.category === activeCategory);

  const bestForMap: Record<string, string> = {
    hatchback: "Solo rides & quick city errands",
    sedan: "Couples, BBI airport & Puri trips",
    suv: "Small families & weekend getaways",
    "large-car": "Families of 6–7 & temple tours",
    "mini-bus": "Group tours, weddings & corporate",
  };

  return (
    <section className="py-8 sm:py-12 lg:py-14 bg-[#F2F5F2] border-b border-[#E5EAE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-6 gap-3 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#02146B] mb-2 bg-[#F1F5F9]/70 px-3 py-1 rounded-full border border-[#C1DAD7]">
              <span>Verified Commercial Fleet Showroom</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] font-display">
              Choose Your Vehicle Category
            </h2>
            <p className="text-xs sm:text-sm text-[#667575] mt-1 sm:mt-1.5 max-w-xl">
              100% yellow-board commercial permits, functioning dual-zone AC, comprehensive passenger insurance, and verified drivers.
            </p>
          </div>

          {/* Interactive Category Filter Pills (Zero Horizontal Scroll - Wrap Naturally) */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 p-1.5 panel-recessed rounded-2xl max-w-full self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 select-none ${
                  activeCategory === cat
                    ? "btn-skeuo-dark text-white font-bold"
                    : "text-[#556464] hover:text-[#0F172A] hover:bg-white/70"
                }`}
              >
                {cat === "All" ? "All Fleet" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid - Clean, Compact 3D Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-5">
          {filteredVehicles.map((vehicle) => {
            const compactModels = vehicle.models.replace(/, /g, " • ");
            const bestForMap: Record<string, string> = {
    hatchback: "Solo rides & quick city errands",
    sedan: "Couples, BBI airport & Puri trips",
    suv: "Small families & weekend getaways",
    "large-car": "Families of 6–7 & temple tours",
    "mini-bus": "Group tours, weddings & corporate",
  };

  return (
              <div
                key={vehicle.id}
                className="rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between bg-white border border-[#E2E8E2] shadow-sm"
              >
                <div>
                  {/* Real Commercial Vehicle Showcase (Tightened Balance) */}
                  <div className="relative h-32 sm:h-40 w-full bg-gradient-to-b from-[#FAF9F5] to-[#E8EFE8] overflow-hidden border-b border-[#D6E0D6]">
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.name} - ${vehicle.models}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover object-center"
                      priority={vehicle.id === "sedan" || vehicle.id === "hatchback"}
                    />
                    {/* Subtle lower gradient vignette for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 bg-[#001162]/95 backdrop-blur-md text-[#FAF9F5] text-[9.5px] sm:text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/20 shadow-md pointer-events-none z-10">
                      {vehicle.category}
                    </div>
                    {vehicle.tag && (
                      <div className="absolute top-2.5 sm:top-3 right-2.5 sm:right-3 bg-gradient-to-b from-[#FDE047] to-[#FEC401] text-[#001162] text-[8.5px] sm:text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs pointer-events-none z-10">
                        {vehicle.tag}
                      </div>
                    )}
                  </div>

                  {/* Content: Name, Example Models, Specs (Tighter Vertical Density) */}
                  <div className="p-2.5 sm:p-4 space-y-1.5 sm:space-y-2.5">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold font-display text-[#0F172A] leading-tight">
                        {vehicle.name}
                      </h3>
                      <p className="text-[10.5px] sm:text-[11px] text-[#556464] font-medium mt-0.5 truncate">
                        {compactModels}
                      </p>
                      <p className="text-[10.5px] sm:text-[11px] font-semibold text-[#02146B] mt-1.5 truncate">
                        Best for: {bestForMap[vehicle.id] ?? bestForMap[vehicle.category.toLowerCase().replace(/\s+/g, "-")] ?? "Comfortable AC rides"}
                      </p>
                    </div>

                    {/* Compact Specs Strip */}
                    <div className="flex items-center justify-between py-1 px-2 sm:py-1.5 sm:px-2.5 bg-[#FAF9F5] rounded-xl border border-[#E5EAE5] text-[10.5px] sm:text-[11px] text-[#455353] font-semibold">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#02146B]" />
                        {vehicle.passengers} Seats
                      </span>
                      <span className="text-[#C1DAD7]">•</span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-[#02146B]" />
                        {vehicle.luggage} Bags
                      </span>
                      <span className="text-[#C1DAD7]">•</span>
                      <span className="text-[#10B981] font-bold">AC</span>
                    </div>
                  </div>
                </div>

                {/* Action Button & Base Rate */}
                <div className="p-2.5 sm:p-4 pt-0 border-t border-[#EEF2EE] flex items-center justify-between mt-1 sm:mt-1.5">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-[#778686] block leading-none">
                      Availability
                    </span>
                    <span className="text-xs font-extrabold text-[#001162]">
                      24/7 Ready
                    </span>
                  </div>

                  <Link
                    href={`/book-cab?vehicle=${vehicle.id}`}
                    className="py-1.5 px-3.5 sm:py-2 sm:px-3.5 rounded-xl bg-[#001162] text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Select</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FEC401]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
