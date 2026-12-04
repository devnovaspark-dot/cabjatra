import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickBookingWidget } from "@/components/home/QuickBookingWidget";

export const metadata: Metadata = {
  title: {
    absolute: "Odisha Tour Package by Cab | Cabjatra",
  },
  description:
    "Explore Odisha with Cabjatra’s flexible cab tour packages. Discover temples, beaches, heritage sites, and scenic destinations with comfortable travel and local expertise.",
  keywords: ["Odisha Tour Package by Cab"],
  alternates: {
    canonical: "https://www.cabjatra.com/",
  },
};
import { PopularJourneysSection } from "@/components/home/PopularJourneysSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { VehicleFleetSection } from "@/components/home/VehicleFleetSection";
import { OdishaDestinationsSection } from "@/components/home/OdishaDestinationsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { TrustSafetySection } from "@/components/home/TrustSafetySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full max-w-full overflow-x-hidden bg-[#FAF9F5]">
      {/* SECTION 1 — HERO & TACTILE CONCIERGE BOOKING PASS */}
      <HeroSection />
      <section className="relative z-30 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 -mt-5 sm:-mt-6 mb-4 sm:mb-6">
        <QuickBookingWidget />
      </section>

      {/* SECTION 2 — CHOOSE YOUR VEHICLE (VERIFIED COMMERCIAL FLEET SHOWROOM) */}
      <VehicleFleetSection />

      {/* SECTION 3 — POPULAR HIGHWAY CORRIDORS (ASYMMETRIC BENTO SHOWCASE) */}
      <PopularJourneysSection />

      {/* SECTION 4 — THE PRE-BOOKED GUARANTEE (HOW CABJATRA WORKS & 10% ADVANCE MATRIX) */}
      <HowItWorksSection />

      {/* SECTION 5 — CORE DEDICATED MOBILITY VERTICALS */}
      <ServicesSection />

      {/* SECTION 6 — TRUST, SAFETY & LEGAL COMPLIANCE PROTOCOLS */}
      <TrustSafetySection />

      {/* SECTION 7 — REAL TRAVELER DISPATCHES & PILGRIMAGE REVIEWS */}
      <TestimonialsSection />

      {/* SECTION 8 — EXPLORE TIMELESS ODISHA (TOUR PACKAGES & TRAVELOGUE) */}
      <OdishaDestinationsSection />

      {/* SECTION 9 — COMMON BOOKING INQUIRIES & OPERATIONS DESK */}
      <FaqSection />

      {/* SECTION 10 — GRAND LUXURY CLOSING CTA */}
      <FinalCtaSection />
    </div>
  );
}
