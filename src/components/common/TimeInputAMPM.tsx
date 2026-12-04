"use client";

import React, { useState, useRef, useEffect } from "react";
import { Clock, Check } from "lucide-react";

export function formatTimeAMPM(time24: string): string {
  if (!time24 || !time24.includes(":")) return "09:00 AM";
  const [hStr, mStr] = time24.split(":");
  const h24 = parseInt(hStr, 10);
  const mins = (mStr || "00").padStart(2, "0").slice(0, 2);
  if (Number.isNaN(h24)) return "09:00 AM";
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${mins} ${period}`;
}

function parseTime24(time24: string): { hour12: number; minute: string; period: "AM" | "PM" } {
  const [hStr, mStr] = (time24 || "09:00").split(":");
  const h24 = parseInt(hStr, 10);
  if (Number.isNaN(h24)) return { hour12: 9, minute: "00", period: "AM" };
  const period: "AM" | "PM" = h24 >= 12 ? "PM" : "AM";
  const hour12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const minute = (mStr || "00").padStart(2, "0").slice(0, 2);
  return { hour12, minute, period };
}

function toTime24(hour12: number, minute: string, period: "AM" | "PM"): string {
  let h24 = hour12 % 12;
  if (period === "PM") h24 += 12;
  return `${String(h24).padStart(2, "0")}:${minute}`;
}

function parseManualTime(raw: string): string | null {
  const cleaned = raw.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2})(?::(\d{1,2}))?\s*(AM|PM)?$/);
  if (!match) return null;
  let h = parseInt(match[1], 10);
  const m = match[2] !== undefined ? parseInt(match[2], 10) : 0;
  const mer = match[3] as "AM" | "PM" | undefined;
  if (Number.isNaN(h) || Number.isNaN(m) || m < 0 || m > 59) return null;
  if (mer) {
    if (h < 1 || h > 12) return null;
    h = h % 12;
    if (mer === "PM") h += 12;
  } else {
    if (h < 0 || h > 23) return null;
  }
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES = ["00", "15", "30", "45"];

interface TimeInputAMPMProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const TimeInputAMPM: React.FC<TimeInputAMPMProps> = ({
  value,
  onChange,
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => formatTimeAMPM(value));
  const containerRef = useRef<HTMLDivElement>(null);

  const { hour12, minute, period } = parseTime24(value);

  useEffect(() => {
    setDraft(formatTimeAMPM(value));
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const updateTime = (nextHour: number, nextMin: string, nextPeriod: "AM" | "PM") => {
    onChange(toTime24(nextHour, nextMin, nextPeriod));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDraft(val);
    const parsed = parseManualTime(val);
    if (parsed) {
      onChange(parsed);
    }
  };

  const handleInputBlur = () => {
    const parsed = parseManualTime(draft);
    if (parsed) {
      onChange(parsed);
      setDraft(formatTimeAMPM(parsed));
    } else {
      setDraft(formatTimeAMPM(value));
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className={`relative flex items-center justify-between gap-1.5 ${className}`}>
        <input
          type="text"
          value={draft}
          onFocus={() => setOpen(true)}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          placeholder="09:00 AM"
          aria-label="Pickup time (AM/PM)"
          className="w-full bg-transparent outline-none text-inherit font-inherit min-w-0"
        />
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open time picker"
          className="shrink-0 text-[#64748B] hover:text-[#001162] cursor-pointer"
        >
          <Clock className="w-3.5 h-3.5" />
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Select Pickup Time"
          className="absolute right-0 sm:left-0 sm:right-auto top-full mt-1.5 w-[216px] rounded-xl bg-white border border-[#E2E8F0] shadow-[0_14px_34px_rgba(0,11,59,0.2)] p-2.5 z-50 text-[#0F172A] space-y-2"
        >
          {/* Compact Header + AM/PM Toggle */}
          <div className="flex items-center justify-between gap-1.5 pb-1.5 border-b border-[#F1F5F9]">
            <span className="text-xs font-extrabold text-[#001162] font-mono">
              {formatTimeAMPM(value)}
            </span>

            <div className="inline-flex p-0.5 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0]">
              {(["AM", "PM"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => updateTime(hour12, minute, p)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold cursor-pointer ${
                    period === p
                      ? "bg-[#001162] text-[#FEC401] shadow-2xs"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Compact 4x3 Hour Grid */}
          <div className="grid grid-cols-4 gap-1">
            {HOURS_12.map((h) => {
              const active = hour12 === h;
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => updateTime(h, minute, period)}
                  className={`py-1 rounded-md text-[11px] font-bold border cursor-pointer ${
                    active
                      ? "bg-[#001162] text-white border-[#001162]"
                      : "bg-[#FAF9F5] text-[#0F172A] border-[#E2E8F0] hover:border-[#FEC401]"
                  }`}
                >
                  {String(h).padStart(2, "0")}
                </button>
              );
            })}
          </div>

          {/* Compact Minute Row */}
          <div className="grid grid-cols-4 gap-1 pt-0.5 border-t border-[#F1F5F9]">
            {MINUTES.map((m) => {
              const active = minute === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateTime(hour12, m, period)}
                  className={`py-1 rounded-md text-[11px] font-bold border cursor-pointer ${
                    active
                      ? "bg-[#FEC401] text-[#001162] border-[#FEC401]"
                      : "bg-[#FAF9F5] text-[#0F172A] border-[#E2E8F0] hover:border-[#FEC401]"
                  }`}
                >
                  :{m}
                </button>
              );
            })}
          </div>

          {/* Compact Done Button */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full py-1.5 rounded-lg bg-[#001162] hover:bg-[#02146B] text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Check className="w-3 h-3 text-[#FEC401]" />
            <span>Done</span>
          </button>
        </div>
      )}
    </div>
  );
};
