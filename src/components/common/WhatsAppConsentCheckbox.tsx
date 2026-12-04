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
    <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F5] p-3 sm:p-3.5 space-y-2 text-[#0F172A]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-[#001162] text-[#FEC401] flex items-center justify-center shrink-0">
            <MessageSquare className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-[#0F172A] text-xs truncate">
            WhatsApp Trip Updates &amp; Confirmation
          </span>
        </div>
        <span className="inline-flex items-center text-[10px] font-semibold text-[#001162] bg-[#E2E8F0]/70 px-2 py-0.5 rounded-full shrink-0">
          <ShieldCheck className="w-3 h-3 mr-0.5 inline text-[#16A34A]" /> Verified
        </span>
      </div>

      <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
        {/* Booking Communication Consent - Unchecked by default */}
        <label className="flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={bookingConsent}
            onChange={(e) => onBookingConsentChange(e.target.checked)}
            className="mt-0.5 w-3.5 h-3.5 rounded border-[#CBD5E1] text-[#001162] focus:ring-[#FEC401] cursor-pointer accent-[#001162]"
          />
          <span className="text-[11px] text-[#0F172A] leading-snug">
            <strong className="font-semibold">I consent to receive essential booking updates</strong>, driver details &amp; 10% advance link via WhatsApp.{" "}
            <span className="text-[#64748B]">(Required)</span>
          </span>
        </label>

        {error && (
          <p className="text-[11px] text-rose-600 font-semibold pl-5">
            {error}
          </p>
        )}

        {/* Distinct Optional Marketing Consent */}
        {showMarketingOption && onMarketingConsentChange && (
          <label className="flex items-start gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={marketingConsent}
              onChange={(e) => onMarketingConsentChange(e.target.checked)}
              className="mt-0.5 w-3.5 h-3.5 rounded border-[#CBD5E1] text-[#001162] focus:ring-[#FEC401] cursor-pointer accent-[#001162]"
            />
            <span className="text-[11px] text-[#64748B] leading-snug">
              <span className="font-medium text-[#0F172A]">Optional:</span> Seasonal Odisha tour offers &amp; festive packages (max 2/month).
            </span>
          </label>
        )}
      </div>
    </div>
  );
};
