"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar } from "lucide-react";

export function formatDateDMY(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function parseDMYToISO(raw: string): string | null {
  const cleaned = raw.trim().replace(/-/g, "/");
  const match = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) return null;
  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 2020 || year > 2100) return null;
  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

interface DateInputDMYProps {
  value: string;
  onChange: (value: string) => void;
  min?: string;
  required?: boolean;
  className?: string;
}

/**
 * Displays and allows manual typing in DD/MM/YYYY format regardless of OS/browser locale,
 * while preserving the native calendar picker and YYYY-MM-DD state value.
 */
export const DateInputDMY: React.FC<DateInputDMYProps> = ({
  value,
  onChange,
  min,
  required = false,
  className = "",
}) => {
  const [draft, setDraft] = useState(() => formatDateDMY(value));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(formatDateDMY(value));
  }, [value]);

  const openPicker = () => {
    const el = inputRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") {
      try {
        el.showPicker();
      } catch {
        el.focus();
      }
    } else {
      el.focus();
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDraft(val);
    const iso = parseDMYToISO(val);
    if (iso) onChange(iso);
  };

  const handleTextBlur = () => {
    const iso = parseDMYToISO(draft);
    if (iso) {
      onChange(iso);
      setDraft(formatDateDMY(iso));
    } else {
      setDraft(formatDateDMY(value));
    }
  };

  return (
    <div className={`relative flex items-center justify-between gap-1.5 ${className}`}>
      <input
        type="text"
        value={draft}
        onChange={handleTextChange}
        onBlur={handleTextBlur}
        placeholder="DD/MM/YYYY"
        required={required}
        aria-label="Date (DD/MM/YYYY)"
        className="w-full bg-transparent outline-none text-inherit font-inherit min-w-0"
      />
      <button
        type="button"
        onClick={openPicker}
        aria-label="Open calendar"
        className="relative shrink-0 text-[#64748B] hover:text-[#001162] cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5 pointer-events-none" />
        <input
          ref={inputRef}
          type="date"
          value={value}
          min={min}
          tabIndex={-1}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Calendar picker"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </button>
    </div>
  );
};
