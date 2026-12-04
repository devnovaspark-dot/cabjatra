import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Jagannath puri tour package | Cabjatra",
  },
  description:
    "Visit the sacred Jagannath Temple and explore Puri with Cabjatra. Choose a convenient tour package for comfortable travel and a rewarding local sightseeing experience.",
  keywords: ["Jagannath puri tour package"],
  alternates: {
    canonical: "https://www.cabjatra.com/jagannath-puri-tour-package",
  },
};

export default function JagannathPuriTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
