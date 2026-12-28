"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Car,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Luxury Architectural Pavilion Card with Centered Content */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#000B3B] text-white p-5 sm:p-8 lg:p-12 text-center flex flex-col items-center justify-center group w-full border border-white/10">
          {/* Subtle Ambient Background Photography */}
          <div className="absolute inset-0 z-0 opacity-25 mix-blend-luminosity pointer-events-none">
            <Image
              src="/images/marine drive highway.webp"
              alt="Scenic coastal highway in Odisha"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#000B3B]/80" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-4 sm:space-y-6 flex flex-col items-center justify-center">
            {/* Centered Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-[#FEC401]">
              <ShieldCheck className="w-4 h-4" />
              <span>Odisha&apos;s Dedicated Cab Booking Platform</span>
            </div>

            {/* Centered Headline */}
            <div className="space-y-2 sm:space-y-3">
              <h2 className="text-2xl sm:text-5xl font-semibold font-display tracking-tight text-[#FAF9F5] leading-tight">
                Ready to Experience Odisha with <br />
                <span className="font-display font-medium text-[#FEC401]">
                  Comfortable Cab Travel?
                </span>
              </h2>
              <p className="text-xs sm:text-base text-[#F1F5F9]/90 leading-relaxed max-w-2xl mx-auto">
                Whether arriving at Biju Patnaik Airport, heading out on an intercity pilgrimage to Puri, or planning a multi-day Golden Triangle tour—reserve your vehicle with complete peace of mind.
              </p>
            </div>

            {/* Centered Action Triggers */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
              <Link
                href="/book-cab"
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-semibold text-xs text-[#000B3B] bg-[#FEC401] hover:bg-[#eab308] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Car className="w-4 h-4 text-[#000B3B]" />
                <span>Plan Your Journey</span>
                <ArrowRight className="w-4 h-4 text-[#000B3B]" />
              </Link>

              <a
                href={COMPANY_CONFIG.contact.whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs text-white bg-[#16A34A] hover:bg-[#15803D] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp Operations Desk</span>
              </a>

              <a
                href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors px-4 py-3.5 bg-white/15 backdrop-blur-md rounded-xl border border-white/35 shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 text-[#FEC401]" />
                <span>Helpline: {COMPANY_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            {/* Centered Trust Assurance Strip */}
            <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 sm:gap-6 text-[10px] sm:text-[11px] text-[#F1F5F9]/75">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
                <span>advance deposit only after availability verification</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
                <span>Verified drivers &amp; clean commercial AC vehicles</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
                <span>Zero last-minute driver cancellations</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
