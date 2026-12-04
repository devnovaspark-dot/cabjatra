"use client";

import React from "react";
import { MessageSquare, ShieldCheck } from "lucide-react";

interface WhatsAppConsentProps {
  bookingConsent: boolean;
  onBookingConsentChange: (checked: boolean) => void;
  marketingConsent?: boolean;
  onMarketingConsentChange?: (checked: boolean) => void;
  showMarketingOption?: boolean;
  error?: string;
}

/**
 * WhatsApp Communication Consent Component
 * Compliant with Meta / AiSensy WhatsApp Business Policy:
 * 1. Opt-in is explicit and NEVER preselected by default.
 * 2. Clear disclosure of message purpose (trip confirmation, voucher, driver details).
 * 3. Marketing updates kept completely distinct and optional.
 */
export const WhatsAppConsentCheckbox: React.FC<WhatsAppConsentProps> = ({
  bookingConsent,
  onBookingConsentChange,
  marketingConsent = false,
  onMarketingConsentChange,
  showMarketingOption = true,
  error,
}) => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAF9F5] p-3.5 sm:p-4 space-y-2.5 text-[#0F172A]">
      <div className="flex items-start gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-[#001162] text-[#FEC401] flex items-center justify-center shrink-0 mt-0.5">
          <MessageSquare className="w-3.5 h-3.5" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 font-bold text-[#0F172A] text-xs">
            <span>WhatsApp Trip Updates &amp; Confirmation</span>
            <span className="inline-flex items-center text-[10px] font-semibold text-[#001162] bg-[#E2E8F0]/70 px-2 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3 mr-0.5 inline text-[#16A34A]" /> Verified
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] mt-0.5 leading-relaxed">
            Prompt dispatch alert, driver contact, car details, and secure 10% advance link on WhatsApp.
          </p>
        </div>
      </div>

      <div className="space-y-2 pt-2.5 border-t border-[#E2E8F0]">
        {/* Booking Communication Consent - Unchecked by default */}
        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={bookingConsent}
            onChange={(e) => onBookingConsentChange(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-[#CBD5E1] text-[#001162] focus:ring-[#FEC401] cursor-pointer accent-[#001162]"
          />
          <span className="text-[11.5px] text-[#0F172A] leading-snug">
            <strong className="font-semibold">I consent to receive essential booking updates</strong>, driver assignment, and reservation alerts via WhatsApp from CabJatra.{" "}
            <span className="text-[#64748B]">(Required for voucher delivery)</span>
          </span>
        </label>

        {error && (
          <p className="text-[11px] text-rose-600 font-semibold pl-6">
            {error}
          </p>
        )}

        {/* Distinct Optional Marketing Consent */}
        {showMarketingOption && onMarketingConsentChange && (
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={marketingConsent}
              onChange={(e) => onMarketingConsentChange(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-[#CBD5E1] text-[#001162] focus:ring-[#FEC401] cursor-pointer accent-[#001162]"
            />
            <span className="text-[11.5px] text-[#64748B] leading-snug">
              <span className="font-medium text-[#0F172A]">Optional:</span> Receive seasonal Odisha tour offers and festive packages (max 2/month; opt-out anytime).
            </span>
          </label>
        )}
      </div>
    </div>
  );
};
