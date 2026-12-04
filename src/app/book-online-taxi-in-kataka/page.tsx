import React from "react";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata = {
  title: {
    absolute: "Book online taxi in kataka (Cuttack) | Cabjatra",
  },
  description:
    "Explore Cuttack with Cabjatra. Book your taxi online for a convenient ride and an easy way to get where you need to go.",
  keywords: ["Book online taxi in kataka"],
  alternates: {
    canonical: "https://www.cabjatra.com/book-online-taxi-in-kataka",
  },
};

export default function BookOnlineTaxiInKatakaPage() {
  return (
    <ServiceDetailPage
      title="Book Online Taxi in Kataka"
      heroHeadline="Book online taxi in kataka"
      subtitle="High Court legal appointments, SCB Medical transit, and Twin-City NH-16 express rides"
      tagline="Punctual corporate mobility, healthcare transfers, and legal transit connecting Kataka & Bhubaneswar"
      badge="Kataka Silver City & Twin-City NH-16"
      heroImage="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=85&w=1600&auto=format&fit=crop"
      overview="Experience reliable online taxi booking across Kataka Silver City. CABJATRA offers dedicated point-to-point and hourly cabs connecting CDA Sectors, Badambadi Bus Stand, Kataka Railway Station, Orissa High Court, Ravenshaw University, and SCB Medical College. Avoid generic ride-hailing drivers who cancel at the last minute — our dispatch desk ensures your car arrives exactly when you need it."
      whyUsPoints={[
        {
          title: "Twin-City NH-16 Highway Express",
          desc: "Seamless 40-minute direct transit between Kataka (CDA / Badambadi) and Bhubaneswar (Patia / Master Canteen / BBI Airport) via the smooth NH-16 corridor.",
          image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=85&w=800&auto=format&fit=crop",
          tag: "NH-16 Express Corridor",
          badge: "✓ 40-Min Twin Transit",
        },
        {
          title: "High Court & Medical Priority Dispatch",
          desc: "Never miss crucial morning court call-overs or OPD appointments. We assign verified drivers who know Kataka's ring roads and bypasses inside out.",
          image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=85&w=800&auto=format&fit=crop",
          tag: "Legal & Healthcare Priority",
          badge: "✓ On-Time Arrival",
        },
        {
          title: "Zero Cancellation Guarantee",
          desc: "Unlike app-based aggregators with frequent driver cancellations, every CABJATRA reservation is confirmed by our operations team and dispatched with absolute certainty.",
          image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=85&w=800&auto=format&fit=crop",
          tag: "Dispatch Assurance",
          badge: "✓ 0% App Cancellation",
        },
      ]}
      routeFares={[
        {
          route: "Kataka Badambadi / CDA ⇄ Bhubaneswar Master Canteen",
          distance: "28 km approx",
          approxDuration: "40 Mins via NH-16",
          sedanEstimate: "₹850 - ₹1,050",
          suvEstimate: "₹1,400 - ₹1,650",
        },
        {
          route: "Kataka ⇄ Biju Patnaik Airport (BBI Direct Drop)",
          distance: "35 km approx",
          approxDuration: "50 Mins Direct",
          sedanEstimate: "₹950 - ₹1,150",
          suvEstimate: "₹1,550 - ₹1,850",
        },
        {
          route: "Kataka ⇄ Puri Jagannath Temple (One-Way / Day Return)",
          distance: "90 km approx",
          approxDuration: "2 hrs via NH-316",
          sedanEstimate: "₹2,200 - ₹2,550",
          suvEstimate: "₹3,300 - ₹3,800",
        },
        {
          route: "Kataka Local Hourly Rental (4 Hrs / 40 Km)",
          distance: "High Court, SCB, Ravenshaw, CDA",
          approxDuration: "4 Hours Standby",
          sedanEstimate: "₹1,200 - ₹1,450",
          suvEstimate: "₹1,850 - ₹2,200",
        },
      ]}
      inclusions={[
        "Air-conditioned commercial sedan (Dzire, Etios) or SUV (Innova, Ertiga)",
        "Experienced highway and city driver fluent in Odia, Hindi, and English",
        "Doorstep pickup anywhere in Kataka (CDA, Cantonment, Badambadi, Chauliaganj)",
        "Luggage assistance and 24/7 central dispatch monitoring",
      ]}
      exclusions={[
        "Highway toll plaza charges on NH-16 (paid actuals if applicable)",
        "Parking slip charges at court premises or hospitals",
        "Additional waiting time beyond agreed hourly package",
      ]}
      bookingCategoryKey="kataka"
      serviceFaq={[
        {
          q: "Can I book a taxi from Kataka directly to Bhubaneswar Airport (BBI)?",
          a: "Yes! We run regular point-to-point airport drops from all Kataka neighborhoods directly to the departure terminal at BBI Airport with zero delays.",
        },
        {
          q: "How does booking confirmation and payment work?",
          a: "Once your cab details are assigned, your vehicle and verified driver are locked instantly. You can pay conveniently via UPI or cash directly at your destination drop.",
        },
        {
          q: "Can I hire a cab in Kataka for waiting during High Court hearings?",
          a: "Absolutely. Our hourly local rentals (4 Hr / 40 Km or 8 Hr / 80 Km) include dedicated driver waiting while you attend legal proceedings or hospital appointments.",
        },
      ]}
    />
  );
}
