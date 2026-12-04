import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Cabjatra | Odisha Cab Booking Support",
  },
  description:
    "Contact Cabjatra for cab bookings, airport transfers and Odisha tour enquiries. Connect with our Bhubaneswar operations team by phone, WhatsApp or email.",
  keywords: ["Contact Cabjatra"],
  alternates: {
    canonical: "https://www.cabjatra.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
