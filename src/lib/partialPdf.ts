import crypto from "crypto";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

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

function getPdfSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.AISENSY_API_KEY ||
    "cabjatra-partial-pdf-secret"
  );
}

export function signPartialPdfToken(bookingId: string): string {
  return crypto
    .createHmac("sha256", getPdfSecret())
    .update(`partial-pdf:${bookingId}`)
    .digest("hex")
    .slice(0, 32);
}

export function verifyPartialPdfToken(bookingId: string, token?: string | null): boolean {
  if (!token) return false;
  const expected = signPartialPdfToken(bookingId);
  if (token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

export interface PartialPdfData {
  refCode: string;
  customerName: string;
  pickupLocation: string;
  dropLocation: string;
  exactPickupAddress?: string;
  exactDropAddress?: string;
  scheduleDate: string;
  scheduleTime: string;
  tripType: string;
  passengers: number;
  vehicleType: string;
  maskedRc: string;
  maskedDriverName: string;
  maskedDriverPhone: string;
  totalFare: number;
  advance10: number;
  balance90: number;
}

// WinAnsi-safe sanitizer (StandardFonts.Helvetica only supports Latin-1 / WinAnsi)
function safeText(val: string): string {
  return val
    .replace(/₹/g, "Rs. ")
    .replace(/→/g, "to")
    .replace(/[^\x20-\xFF]/g, " ");
}

export async function buildPartialBookingPdf(data: PartialPdfData): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const navy = rgb(0, 0.043, 0.231); // #000B3B
  const gold = rgb(0.996, 0.769, 0.004); // #FEC401
  const emerald = rgb(0.024, 0.588, 0.412); // #069669
  const slate900 = rgb(0.059, 0.09, 0.165);
  const slate600 = rgb(0.278, 0.333, 0.412);
  const slate400 = rgb(0.58, 0.639, 0.722);
  const borderGray = rgb(0.886, 0.91, 0.941);
  const cardBg = rgb(0.973, 0.98, 0.988);
  const white = rgb(1, 1, 1);

  // Header Banner
  page.drawRectangle({ x: 0, y: height - 110, width, height: 110, color: navy });
  page.drawRectangle({ x: 0, y: height - 114, width, height: 4, color: gold });

  page.drawText("CABJATRA", {
    x: 42,
    y: height - 52,
    size: 24,
    font: fontBold,
    color: white,
  });
  page.drawText("PARTIAL BOOKING & CAB ALLOCATION SLIP", {
    x: 42,
    y: height - 76,
    size: 10,
    font: fontBold,
    color: gold,
  });
  page.drawText("Protected Preview - Full Driver & RC details unlock after 10% advance", {
    x: 42,
    y: height - 94,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.8, 0.85, 0.95),
  });

  // Ref Badge
  const refBadgeText = safeText(data.refCode);
  page.drawRectangle({
    x: width - 165,
    y: height - 76,
    width: 123,
    height: 36,
    color: rgb(0.07, 0.14, 0.42),
    borderColor: gold,
    borderWidth: 1,
  });
  page.drawText("BOOKING REF", {
    x: width - 152,
    y: height - 54,
    size: 7.5,
    font: fontBold,
    color: gold,
  });
  page.drawText(refBadgeText, {
    x: width - 152,
    y: height - 69,
    size: 12,
    font: fontBold,
    color: white,
  });

  let y = height - 148;

  const drawSectionTitle = (title: string) => {
    page.drawText(safeText(title.toUpperCase()), {
      x: 42,
      y,
      size: 9.5,
      font: fontBold,
      color: navy,
    });
    y -= 8;
    page.drawLine({
      start: { x: 42, y },
      end: { x: width - 42, y },
      thickness: 1,
      color: borderGray,
    });
    y -= 18;
  };

  const drawRow = (label: string, value: string, highlight = false) => {
    page.drawText(safeText(label), {
      x: 42,
      y,
      size: 10,
      font: fontRegular,
      color: slate600,
    });
    page.drawText(safeText(value).slice(0, 62), {
      x: 200,
      y,
      size: 10,
      font: fontBold,
      color: highlight ? emerald : slate900,
    });
    y -= 20;
  };

  // 1. Customer & Trip Details
  drawSectionTitle("1. Trip & Schedule Details");
  drawRow("Customer Name", data.customerName);
  drawRow("Route", `${data.pickupLocation} to ${data.dropLocation}`);
  if (data.exactPickupAddress) {
    drawRow("Pickup Point", data.exactPickupAddress);
  }
  if (data.exactDropAddress) {
    drawRow("Drop Point", data.exactDropAddress);
  }
  drawRow("Pickup Schedule", `${data.scheduleDate} at ${data.scheduleTime}`);
  drawRow("Trip Type", `${data.tripType.toUpperCase()} (${data.passengers} Pax)`);

  y -= 12;

  // 2. Cab & Driver (Masked Preview)
  drawSectionTitle("2. Allocated Cab & Driver (Protected Preview)");
  page.drawRectangle({
    x: 42,
    y: y - 78,
    width: width - 84,
    height: 92,
    color: cardBg,
    borderColor: borderGray,
    borderWidth: 1,
  });
  y -= 6;
  const drawCardRow = (label: string, value: string) => {
    page.drawText(safeText(label), {
      x: 56,
      y,
      size: 10,
      font: fontRegular,
      color: slate600,
    });
    page.drawText(safeText(value).slice(0, 56), {
      x: 210,
      y,
      size: 10,
      font: fontBold,
      color: navy,
    });
    y -= 20;
  };
  drawCardRow("Vehicle Category", data.vehicleType);
  drawCardRow("Cab RC Number", `${data.maskedRc}  (Masked until 10% advance)`);
  drawCardRow("Driver Name", data.maskedDriverName);
  drawCardRow("Driver Contact", `${data.maskedDriverPhone}  (Masked until 10% advance)`);

  y -= 24;

  // 3. Fare & 10% Advance Summary
  drawSectionTitle("3. Fare & Advance Payment Summary");

  const boxWidth = (width - 84 - 24) / 3;
  const boxes = [
    {
      label: "TOTAL FARE",
      amount: `Rs. ${data.totalFare.toLocaleString("en-IN")}`,
      bg: cardBg,
      border: borderGray,
      textColor: navy,
    },
    {
      label: "10% ADVANCE DUE NOW",
      amount: `Rs. ${data.advance10.toLocaleString("en-IN")}`,
      bg: rgb(0.925, 0.992, 0.961),
      border: rgb(0.655, 0.953, 0.816),
      textColor: emerald,
    },
    {
      label: "90% BALANCE ON DROP",
      amount: `Rs. ${data.balance90.toLocaleString("en-IN")}`,
      bg: cardBg,
      border: borderGray,
      textColor: slate900,
    },
  ];

  boxes.forEach((b, idx) => {
    const bx = 42 + idx * (boxWidth + 12);
    page.drawRectangle({
      x: bx,
      y: y - 54,
      width: boxWidth,
      height: 64,
      color: b.bg,
      borderColor: b.border,
      borderWidth: 1,
    });
    page.drawText(b.label, {
      x: bx + 12,
      y: y - 12,
      size: 7.5,
      font: fontBold,
      color: slate600,
    });
    page.drawText(b.amount, {
      x: bx + 12,
      y: y - 36,
      size: 15,
      font: fontBold,
      color: b.textColor,
    });
  });

  y -= 86;

  // Notice box
  page.drawRectangle({
    x: 42,
    y: y - 48,
    width: width - 84,
    height: 58,
    color: rgb(1, 0.984, 0.922),
    borderColor: rgb(0.992, 0.902, 0.541),
    borderWidth: 1,
  });
  page.drawText("NEXT STEP TO CONFIRM YOUR TRIP", {
    x: 56,
    y: y - 12,
    size: 8.5,
    font: fontBold,
    color: rgb(0.573, 0.251, 0.055),
  });
  page.drawText(
    `Please pay the 10% advance of Rs. ${data.advance10.toLocaleString("en-IN")} to lock your cab. Full driver phone & complete RC`,
    {
      x: 56,
      y: y - 28,
      size: 9,
      font: fontRegular,
      color: slate900,
    }
  );
  page.drawText("details will be shared immediately upon 10% advance confirmation.", {
    x: 56,
    y: y - 40,
    size: 9,
    font: fontRegular,
    color: slate900,
  });

  // Footer
  page.drawLine({
    start: { x: 42, y: 68 },
    end: { x: width - 42, y: 68 },
    thickness: 0.75,
    color: borderGray,
  });
  page.drawText("Cabjatra - Pre-Booked Cab & Odisha Tour Services | https://www.cabjatra.com", {
    x: 42,
    y: 50,
    size: 8.5,
    font: fontRegular,
    color: slate400,
  });

  return pdfDoc.save();
}
