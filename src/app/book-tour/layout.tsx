import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Book Odisha Tour Package by Cab | Cabjatra",
  },
  description:
    "Book an Odisha tour package by cab with Cabjatra. Explore Puri, Konark, Chilika and Bhubaneswar with private commercial cabs and customised travel plans.",
  keywords: ["Book Odisha Tour Package by Cab"],
  alternates: {
    canonical: "https://www.cabjatra.com/book-tour",
  },
};

export default function BookTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
