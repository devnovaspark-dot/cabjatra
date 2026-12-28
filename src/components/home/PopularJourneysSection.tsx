import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight, ShieldCheck, Plane, Compass, Navigation } from "lucide-react";

export const PopularJourneysSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF9F5] border-b border-slate-200/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FEC401]" />
              <span>Curated Highway Corridors</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#000B3B] font-display tracking-tight leading-[1.1]">
              Popular Journeys &amp; Routes
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed max-w-xl">
              Travel between Odisha&apos;s primary economic and spiritual hubs with verified commercial drivers, guaranteed on-time departure, and clean air-conditioned vehicles.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* BENTO 1: THE ICONIC CORRIDOR (BHUBANESWAR TO PURI) — 7 Columns, Large Feature */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden relative group flex flex-col justify-between min-h-[300px] sm:min-h-[430px] border border-slate-200/40 shadow-md">
            {/* Background Image with Rich Dramatic Contrast Overlay */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/Bhubaneswar ⇄ Puri card.webp"
                alt="Bhubaneswar to Puri Golden Beach Highway"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/95 via-[#000B3B]/50 to-black/20" />
            </div>

            {/* Top Badges */}
            <div className="relative z-10 p-5 sm:p-8 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="bg-[#FEC401] text-[#000B3B] text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Most Booked Corridor
                </span>
                <span className="bg-black/45 backdrop-blur-md text-white text-[9.5px] sm:text-[10px] font-semibold px-3 py-1 rounded-full border border-white/20">
                  NH-316 Highway
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10.5px] sm:text-xs text-white font-semibold bg-black/45 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <Clock className="w-3.5 h-3.5 text-[#FEC401]" />
                <span>1 hr 20 min (60 km)</span>
              </div>
            </div>

            {/* Content & Action */}
            <div className="relative z-10 p-5 sm:p-8 space-y-4">
              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold font-display text-white tracking-tight drop-shadow-sm">
                  Bhubaneswar ⇄ Puri Golden Beach
                </h3>
                <p className="text-xs sm:text-sm text-white/90 max-w-xl mt-1.5 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  Direct highway transit via NH-316 to Lord Jagannath Temple &amp; the Blue Flag Golden Beach. Drivers hold designated temple parking passes and know the Marine Drive bypass.
                </p>
              </div>

              {/* Highway Perks Strip */}
              <div className="flex flex-wrap gap-2 text-[10.5px] sm:text-[11px] text-white font-medium">
                <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>All Toll &amp; FASTag Included</span>
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>Doorstep Pickup</span>
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 hidden sm:flex items-center gap-1.5">
                  <span>Dedicated Temple Standby</span>
                </span>
              </div>

              <div className="pt-3.5 border-t border-white/15 flex items-center justify-between gap-3">
                <div className="text-[11px] text-[#FEC401] font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>14 Cabs Active Today</span>
                </div>
                <Link
                  href="/book-cab?service=outstation&to=Puri%20Golden%20Beach"
                  className="h-10 px-5 rounded-xl bg-[#FEC401] hover:bg-[#eab308] text-[#000B3B] font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <span>Reserve Route</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* BENTO 2: BBI AIRPORT TRANSFERS — 5 Columns */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden flex flex-col justify-between group border border-slate-200 hover:border-slate-300 shadow-sm transition-colors bg-white">
            <div className="relative h-44 sm:h-56 w-full overflow-hidden border-b border-slate-100">
              <Image
                src="/images/Bhubaneswar Airport Transfers.webp"
                alt="Bhubaneswar BBI Airport Transfers"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/95 via-[#000B3B]/50 to-black/15" />

              <div className="absolute top-3.5 left-3.5 bg-[#000B3B]/90 backdrop-blur-md text-[#FEC401] text-[10px] font-bold px-3 py-1 rounded-full border border-white/15 flex items-center gap-1.5 shadow-sm">
                <Plane className="w-3 h-3" />
                <span>BBI Airport Radar Sync</span>
              </div>

              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <h3 className="text-base sm:text-xl font-extrabold font-display tracking-tight">
                  Bhubaneswar Airport Transfers
                </h3>
                <div className="text-[11px] text-white/90 flex items-center gap-1.5 mt-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>Citywide 20–40 Mins • Zero Delay Fees</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                Pre-book arrival or departure at Biju Patnaik International Airport. We track incoming flights live—if delayed, your driver adjusts arrival with zero extra charge.
              </p>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#000B3B] flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>Terminal Meet</span>
                </span>
                <Link
                  href="/book-cab?service=airport&to=Biju%20Patnaik%20Airport%20(BBI)"
                  className="h-9 px-4 rounded-xl bg-[#000B3B] hover:bg-[#0B2270] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_-4px_rgba(0,11,59,0.4)] transition-all shrink-0"
                >
                  <span>Book Cab</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FEC401] transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* BENTO 3: THE SUN TEMPLE & MARINE DRIVE CIRCUIT (KONARK) — 6 Columns */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden flex flex-col justify-between group border border-slate-200 hover:border-slate-300 shadow-sm transition-colors bg-white">
            <div className="relative h-44 sm:h-56 w-full overflow-hidden border-b border-slate-100">
              <Image
                src="/images/Konark Sun Temple.webp"
                alt="Majestic Konark Sun Temple stone architecture and carvings"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/95 via-[#000B3B]/50 to-black/15" />

              <div className="absolute top-3.5 left-3.5 bg-[#000B3B]/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/15 shadow-sm">
                Heritage &amp; Coastal Marine Drive
              </div>

              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <h3 className="text-base sm:text-xl font-extrabold font-display tracking-tight">
                  Konark Sun Temple &amp; Marine Drive
                </h3>
                <div className="text-[11px] text-white/90 flex items-center gap-1.5 mt-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>65 km from BBI • Scenic Coastal Route</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                Drive along one of India&apos;s most breathtaking ocean roads from Puri to Konark. Includes dedicated waiting buffer for Sun Temple exploration and beach halts.
              </p>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#000B3B] flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 shrink-0">
                  <Compass className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>Standby Included</span>
                </span>
                <Link
                  href="/book-cab?service=outstation&to=Konark%20Sun%20Temple"
                  className="h-9 px-4 rounded-xl bg-[#000B3B] hover:bg-[#0B2270] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_-4px_rgba(0,11,59,0.4)] transition-all shrink-0"
                >
                  <span>Book Cab</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FEC401] transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* BENTO 4: TWIN CITY CORRIDOR (BHUBANESWAR TO KATAKA) — 6 Columns */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden flex flex-col justify-between group border border-slate-200 hover:border-slate-300 shadow-sm transition-colors bg-white">
            <div className="relative h-44 sm:h-56 w-full overflow-hidden border-b border-slate-100">
              <Image
                src="/images/Bhubaneswar ⇄ Kataka Express.webp"
                alt="Highway transit between Bhubaneswar and Kataka"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/95 via-[#000B3B]/50 to-black/15" />

              <div className="absolute top-3.5 left-3.5 bg-[#000B3B]/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/15 shadow-sm">
                Twin City Transit Corridor
              </div>

              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <h3 className="text-base sm:text-xl font-extrabold font-display tracking-tight">
                  Bhubaneswar ⇄ Kataka Express
                </h3>
                <div className="text-[11px] text-white/90 flex items-center gap-1.5 mt-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>28 km • 40 min Direct via NH-16</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                Seamless mobility connecting Infocity, Patia, Master Canteen, and CDA Kataka / Badambadi for High Court appointments, SCB Medical, and daily transit.
              </p>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#000B3B] flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401]" />
                  <span>Guaranteed Driver</span>
                </span>
                <Link
                  href="/book-cab?service=local&to=Kataka%20Badambadi"
                  className="h-9 px-4 rounded-xl bg-[#000B3B] hover:bg-[#0B2270] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_-4px_rgba(0,11,59,0.4)] transition-all shrink-0"
                >
                  <span>Book Ride</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FEC401] transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
