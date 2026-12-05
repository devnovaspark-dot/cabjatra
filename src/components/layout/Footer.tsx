"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  MessageSquare,
  Copy,
  Check,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { BrandLogo } from "@/components/common/BrandLogo";

export const Footer: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyToClipboard = (text: string, type: "phone" | "email") => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      if (type === "phone") {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      } else {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#000B3B] via-[#00082E] to-[#000620] text-[#F1F5F9] pt-8 sm:pt-10 pb-6 border-t-2 border-[#FEC401]/30 font-sans relative overflow-hidden print:hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Dispatch CTA Strip */}
        <div className="mb-8 p-4 sm:p-6 rounded-2xl bg-[#02146B]/70 border border-[#FEC401]/30 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="text-center lg:text-left space-y-1">
            <h3 className="text-lg sm:text-xl font-bold font-display text-white">
              Need Instant Cab Dispatch or a{" "}
              <span className="text-[#FEC401]">Custom Tour Plan?</span>
            </h3>
            <p className="text-xs text-[#F1F5F9]/80">
              100% yellow-board commercial fleet • Verified drivers • advance after confirmation
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto shrink-0">
            <a
              href={COMPANY_CONFIG.contact.whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>

            <a
              href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
              className="w-full sm:w-auto justify-center px-5 py-2.5 rounded-xl bg-[#000B3B] hover:bg-[#0A228C] text-white border border-[#FEC401]/45 font-bold text-xs inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#FEC401]" />
              <span>{COMPANY_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Clean 4-Column Footer Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10 text-xs">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link href="/" className="inline-block" aria-label="CABJATRA Home">
              <BrandLogo size="lg" variant="light" />
            </Link>

            <p className="text-xs text-[#F1F5F9]/75 leading-relaxed max-w-sm">
              Odisha&apos;s pre-booked mobility platform connecting travelers with verified commercial drivers, guaranteed dispatch, and clean AC cabs.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={COMPANY_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#1877F2] border border-white/15 flex items-center justify-center transition-colors text-white"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.5v-3H10V9.5C10 7.01 11.49 5.63 13.77 5.63c1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 3h-2.33v6.8c4.56-.93 8-4.96 8-9.8z" />
                </svg>
              </a>
              <a
                href={COMPANY_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#E4405F] border border-white/15 flex items-center justify-center transition-colors text-white"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={COMPANY_CONFIG.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-black border border-white/15 flex items-center justify-center transition-colors text-white"
                aria-label="Twitter / X"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={COMPANY_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#0A66C2] border border-white/15 flex items-center justify-center transition-colors text-white"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FEC401]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-[#F1F5F9]/80">
              <li><Link href="/" className="hover:text-[#FEC401] transition-colors">Home</Link></li>
              <li><Link href="/book-cab" className="hover:text-[#FEC401] transition-colors">Book a Cab</Link></li>
              <li><Link href="/book-tour" className="hover:text-[#FEC401] transition-colors">Book a Tour</Link></li>
              <li><Link href="/how-it-works" className="hover:text-[#FEC401] transition-colors">How It Works</Link></li>
              <li><Link href="/about" className="hover:text-[#FEC401] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#FEC401] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Cabs & Tours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FEC401]">
              Cabs &amp; Tours
            </h4>
            <ul className="space-y-2 text-xs text-[#F1F5F9]/80">
              <li><Link href="/cab-service-in-bhubaneswar" className="hover:text-[#FEC401] transition-colors">Cab Service in Bhubaneswar</Link></li>
              <li><Link href="/cab-service-in-puri" className="hover:text-[#FEC401] transition-colors">Cab Service in Puri</Link></li>
              <li><Link href="/book-online-taxi-in-kataka" className="hover:text-[#FEC401] transition-colors">Online Taxi in Kataka</Link></li>
              <li><Link href="/services/airport-transfers" className="hover:text-[#FEC401] transition-colors">BBI Airport Transfers</Link></li>
              <li><Link href="/services/outstation-cabs" className="hover:text-[#FEC401] transition-colors">Outstation Cabs</Link></li>
              <li><Link href="/odisha-sightseeing-tour-packages" className="hover:text-[#FEC401] transition-colors">Odisha Tour Packages</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Dispatch */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FEC401]">
              24/7 Operations Desk
            </h4>
            <div className="space-y-2.5 text-xs text-[#F1F5F9]/80">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#FEC401] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
                  <span className="font-semibold text-white">{COMPANY_CONFIG.contact.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(COMPANY_CONFIG.contact.phoneRaw, "phone")}
                  className="text-[10px] text-[#FEC401] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  aria-label="Copy phone"
                >
                  {copiedPhone ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPhone ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${COMPANY_CONFIG.contact.supportEmail}`}
                  className="flex items-center gap-2 hover:text-[#FEC401] transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
                  <span className="truncate">{COMPANY_CONFIG.contact.supportEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(COMPANY_CONFIG.contact.supportEmail, "email")}
                  className="text-[10px] text-[#FEC401] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                  aria-label="Copy email"
                >
                  {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FEC401] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[11px]">{COMPANY_CONFIG.contact.registeredAddress}</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#A7F3D0]">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>24/7 Dispatch &bull; STA Odisha Compliant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Legal Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F1F5F9]/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-[#FEC401] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/25">&bull;</span>
            <Link href="/terms-conditions" className="hover:text-[#FEC401] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/25">&bull;</span>
            <Link href="/cancellation-policy" className="hover:text-[#FEC401] transition-colors">
              Refund Policy
            </Link>
          </div>

          <div className="flex items-center gap-1.5 text-center sm:text-right">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FEC401] shrink-0" />
            <span>
              &copy; 2026 <strong className="text-white">{COMPANY_CONFIG.legalBusinessName}</strong>. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
