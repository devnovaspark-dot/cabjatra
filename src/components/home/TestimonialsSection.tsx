"use client";

import React from "react";
import {
  Quote,
  MapPin,
  Star,
  CheckCircle2,
  ShieldCheck,
  Car,
  UserCheck,
  User,
  Check,
} from "lucide-react";

interface TestimonialItem {
  id: string;
  author: string;
  travelerType: string;
  location: string;
  route: string;
  driverMention: string;
  driverExp: string;
  vehicle: string;
  feedback: string;
  date: string;
}

const EXPERIENCES: TestimonialItem[] = [
  {
    id: "exp-1",
    author: "Subham & Rita Mohanty",
    travelerType: "Family Pilgrimage",
    location: "Kolkata, West Bengal",
    route: "BBI Airport → Puri Jagannath Temple → Konark",
    driverMention: "Driver Subash",
    driverExp: "Puri-Konark Route",
    vehicle: "Toyota Innova Crysta (AC)",
    feedback:
      "Booked a 3-day cab for my parents' Puri darshan and Konark trip. Subash arrived before time at BBI arrivals, drove calmly along Marine Drive, and dropped us as close as permitted to the temple gate so my mother didn't have to walk far.",
    date: "Nov 2026",
  },
  {
    id: "exp-2",
    author: "Karthik Nair",
    travelerType: "Business Travel",
    location: "Bengaluru, Karnataka",
    route: "BBI Airport → Patia Infocity",
    driverMention: "Driver Rakesh",
    driverExp: "Airport Pickup",
    vehicle: "Sedan (AC)",
    feedback:
      "My evening flight was delayed by 45 minutes. Unlike app cabs that cancel late at night, the driver tracked the flight and waited outside the gate. Clean car, straightforward fare, and GST bill arrived the next morning.",
    date: "Oct 2026",
  },
  {
    id: "exp-3",
    author: "Pravat Kumar Panda",
    travelerType: "Family Day Trip",
    location: "Bhubaneswar, Odisha",
    route: "Bhubaneswar → Satapada Chilika Lake",
    driverMention: "Driver Manoj",
    driverExp: "Chilika Highway",
    vehicle: "SUV (AC)",
    feedback:
      "Took a full-day cab to Satapada with family. No surprises on pricing—fuel and route charges were clear before the trip started. Manoj knew the highway well and waited comfortably while we did the boat ride.",
    date: "Oct 2026",
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-8 sm:py-12 lg:py-14 bg-[#FAF9F5] border-b border-[#E5EAE5] relative overflow-hidden">
      {/* Subtle Ambient Decorative Gradients */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#FEC401]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#02146B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with generous clearance */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 sm:mb-8 gap-4 pb-4 border-b border-[#E2E8E2]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F1F5F9]/80 text-[10px] font-bold text-[#02146B] uppercase tracking-wider mb-2.5 border border-[#B6D6D2] shadow-xs">
              <span>Guest Reviews &bull; Pre-Booked Odisha Cabs</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] font-display tracking-tight">
              What Our Travelers Say
            </h2>
            <p className="text-xs sm:text-sm text-[#556464] mt-2 leading-relaxed">
              Feedback from families, pilgrims, and business travelers who booked cabs with us across Odisha.
            </p>
          </div>

          {/* Verified Booking Badge */}
          <div className="flex items-center gap-3 self-start lg:self-auto bg-white px-4 py-2.5 rounded-2xl border border-[#D5DDD5] shadow-xs">
            <div className="flex text-[#FEC401]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FEC401]" />
              ))}
            </div>
            <div className="border-l border-[#E5ECE5] pl-3">
              <span className="text-xs font-black text-[#0F172A] block leading-none">
                Verified Trips
              </span>
              <span className="text-[10px] text-[#667575] font-semibold">
                Commercial Yellow-Plate Fleet
              </span>
            </div>
          </div>
        </div>

        {/* Exactly 3 Flagship Luxury Testimonial Cards (Balanced 3-Column Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-7 items-stretch">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-gradient-to-b from-white via-[#FCFDFC] to-[#F5F8F5] border-2 border-[#D6E0D6] shadow-[0_8px_24px_rgba(7,59,58,0.06)] hover:shadow-[0_16px_40px_rgba(7,59,58,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative group overflow-hidden"
            >
              {/* Top Golden Micro-Accent Bar on Hover */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FEC401] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Watermark Quote Emblem */}
              <Quote className="absolute right-4 top-12 w-20 h-20 text-[#FEC401]/10 pointer-events-none select-none transition-transform group-hover:scale-110 duration-500" />

              <div className="space-y-3 sm:space-y-4 relative z-10">
                {/* Card Top: Stars & Trip Verification Seal */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-[#FEC401] drop-shadow-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#FEC401]" />
                      ))}
                    </div>
                    <span className="text-[9.5px] sm:text-[10px] font-black text-[#02146B] bg-[#F1F5F9] px-2 py-0.5 rounded-md">
                      5.0 &bull; EXCELLENT
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[9.5px] font-bold text-[#02146B] bg-emerald-50 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-emerald-200 shadow-xs">
                    <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                    <span>Verified Trip</span>
                  </span>
                </div>

                {/* Traveler Category & Route Plaque */}
                <div className="space-y-1 sm:space-y-1.5">
                  <span className="text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-wider text-[#FEC401] block">
                    ✦ {exp.travelerType}
                  </span>
                  <div className="text-[11.5px] sm:text-xs font-bold text-[#0F172A] bg-white p-2.5 sm:p-3 rounded-xl border border-[#D5DDD5] flex items-start gap-2 shadow-xs">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#02146B] shrink-0 mt-0.5" />
                    <span className="leading-snug">{exp.route}</span>
                  </div>
                </div>

                {/* Feedback Quote - Comfortable Reading Typography */}
                <p className="text-[12.5px] sm:text-sm text-[#2C3E3E] leading-relaxed font-normal pt-0.5">
                  &ldquo;{exp.feedback}&rdquo;
                </p>

                {/* Driver & Vehicle Credentials Strip */}
                <div className="pt-2.5 sm:pt-3 border-t border-[#E5ECE5] bg-[#FAF9F5] p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-[#D8E2D8] space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between text-[11.5px] sm:text-xs font-bold text-[#02146B]">
                    <div className="flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FEC401] shrink-0" />
                      <span>{exp.driverMention}</span>
                    </div>
                    <span className="text-[9.5px] sm:text-[10px] text-[#667575] font-semibold bg-white px-2 py-0.5 rounded-md border border-[#D5DDD5]">
                      {exp.driverExp}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11.5px] sm:text-xs text-[#0F172A] pt-1 border-t border-[#E5ECE5]/60">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <Car className="w-3.5 h-3.5 text-[#02146B] shrink-0" />
                      <span>{exp.vehicle}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Author Profile Footer */}
              <div className="mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-[#E5ECE5] flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#02146B] border-2 border-[#FEC401] shadow-[0_2px_8px_rgba(217,165,43,0.3)] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#FEC401]" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] flex items-center gap-1 font-display">
                      <span>{exp.author}</span>
                      <Check className="w-3.5 h-3.5 text-[#10B981] stroke-[3]" />
                    </h4>
                    <span className="text-[10.5px] sm:text-[11px] text-[#667575] block font-medium">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[9.5px] sm:text-[10px] text-[#556464] font-semibold bg-white px-2.5 py-1 rounded-full border border-[#D6E0D6] shadow-xs inline-block">
                    {exp.date.replace("Travel Date: ", "")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Guarantee Strip */}
        <div className="mt-10 sm:mt-12 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#02146B] to-[#000B3B] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#FEC401]/30 shadow-lg">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#FEC401] text-[#001162] flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-xs sm:text-sm font-bold block text-white font-display">
                100% Commercial Fleet &bull; Zero Driver Cancellations
              </strong>
              <p className="text-[11px] text-[#A7F3D0] mt-0.5">
                Every reservation is backed by our verified driver dispatch protocol across Odisha.
              </p>
            </div>
          </div>

          <a
            href="/book-cab"
            className="px-5 py-2.5 rounded-xl bg-[#FAF9F5] hover:bg-white text-[#02146B] font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition shrink-0"
          >
            <span>Experience Verified Travel</span>
          </a>
        </div>
      </div>
    </section>
  );
};
