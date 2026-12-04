import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Bhubaneswar Tour Packages | Cabjatra",
  },
  description:
    "Discover Bhubaneswar with Cabjatra tour packages, featuring visits to iconic temples, historic landmarks, and local attractions for a memorable trip.",
  keywords: ["Bhubaneswar Tour Packages"],
  alternates: {
    canonical: "https://www.cabjatra.com/bhubaneswar-tour-packages",
  },
};

export default function BhubaneswarTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
