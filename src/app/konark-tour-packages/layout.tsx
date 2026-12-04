import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Konark Tour Packages | Cabjatra",
  },
  description:
    "Plan a seamless Konark getaway with Cabjatra tour packages. Experience the Sun Temple, coastal charm, and local highlights with a trip tailored for you.",
  keywords: ["Konark Tour Packages"],
  alternates: {
    canonical: "https://www.cabjatra.com/konark-tour-packages",
  },
};

export default function KonarkTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
