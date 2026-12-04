import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "How Cab Booking Works in Odisha | Cabjatra",
  },
  description:
    "Learn how Cabjatra works, from selecting your route and vehicle to driver verification, advance payment and confirmed cab dispatch across Odisha.",
  keywords: ["How Cab Booking Works in Odisha"],
};

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
