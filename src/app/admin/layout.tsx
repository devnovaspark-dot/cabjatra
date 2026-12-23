import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: {
    absolute: "CabJatra Dispatch Admin | Real-Time Booking Console",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[9999] overflow-y-scroll [scrollbar-gutter:stable] bg-[#F4F6FA] text-[#0F172A] antialiased">
      {children}
    </div>
  );
}
