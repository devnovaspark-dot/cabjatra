"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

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
 * Opt-in is explicit and never preselected by default.
 */
export const WhatsAppConsentCheckbox: React.FC<WhatsAppConsentProps> = ({
  bookingConsent,
  onBookingConsentChange,
  error,
}) => {
  return (
    <label
      className={`block rounded-2xl border p-3.5 sm:p-4 cursor-pointer select-none transition-all ${
        bookingConsent
          ? "border-emerald-300 bg-emerald-50/55 shadow-2xs"
          : error
            ? "border-rose-300 bg-rose-50/40"
            : "border-[#E2E8F0] bg-[#FAF9F5] hover:border-[#CBD5E1]"
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={bookingConsent}
          onChange={(e) => onBookingConsentChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-[#CBD5E1] text-[#001162] focus:ring-[#FEC401] cursor-pointer accent-[#001162] shrink-0"
        />
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-[#001162] text-[#FEC401] flex items-center justify-center shrink-0">
              <MessageSquare className="w-3 h-3" />
            </span>
            <span className="font-bold text-[#0F172A] text-xs">
              WhatsApp Trip Updates &amp; Confirmation
            </span>
          </div>
          <p className="text-[11.5px] text-[#475569] leading-snug">
            <strong className="font-semibold text-[#0F172A]">I consent to receive essential booking updates</strong>, driver details &amp; advance link via WhatsApp.{" "}
            <span className="text-[#64748B]">(Required)</span>
          </p>
        </div>
      </div>

      {error && (
        <p className="text-[11px] text-rose-600 font-semibold pl-7 mt-1.5">
          {error}
        </p>
      )}
    </label>
  );
};
