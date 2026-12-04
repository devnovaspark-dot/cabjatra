import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Puri Tour Packages | Cabjatra",
  },
  description:
    "Explore the spiritual charm and coastal beauty of Puri with Cabjatra tour packages. Plan your journey with convenient travel options and memorable local experiences.",
  keywords: ["Puri Tour Packages"],
  alternates: {
    canonical: "https://www.cabjatra.com/puri-tour-packages",
  },
};

export default function PuriTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
