export function maskRcNumber(rc?: string | null): string {
  const raw = String(rc ?? "").trim().toUpperCase();
  if (!raw) return "Pending";
  if (raw.includes("-")) {
    const parts = raw.split("-").filter(Boolean);
    if (parts.length >= 3) {
      return `${parts[0]}-${parts[1]}-${"*".repeat(parts[2].length)}${
        parts.length > 3 ? `-${parts.slice(3).join("-")}` : ""
      }`;
    }
  }
  if (raw.length <= 4) return raw;
  return `${raw.slice(0, 4)}${"*".repeat(Math.max(2, raw.length - 8))}${raw.slice(-4)}`;
}

export function formatCustomerName(name?: string | null): string {
  const cleaned = String(name ?? "").trim();
  if (!cleaned) return "Customer";
  return cleaned
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function maskDriverName(name?: string | null): string {
  const parts = String(name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Assigned Driver";
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1].slice(0, 1).toUpperCase()}.`;
}

export function formatScheduleDateText(dateStr?: string | null): string {
  if (!dateStr) return "TBD";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatScheduleTimeText(timeStr?: string | null): string {
  if (!timeStr) return "TBD";
  const [hRaw, mRaw] = timeStr.slice(0, 5).split(":");
  const h = Number(hRaw);
  const m = Number(mRaw);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeStr;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}
