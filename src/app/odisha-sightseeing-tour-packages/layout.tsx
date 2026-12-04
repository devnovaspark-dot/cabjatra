import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Odisha Sightseeing Tour Packages | Cabjatra",
  },
  description:
    "Plan your Odisha getaway with Cabjatra sightseeing tour packages. Enjoy convenient trips to the state’s famous temples, beaches, and cultural landmarks.",
  keywords: ["Odisha Sightseeing Tour Packages"],
  alternates: {
    canonical: "https://www.cabjatra.com/odisha-sightseeing-tour-packages",
  },
};

export default function OdishaSightseeingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
