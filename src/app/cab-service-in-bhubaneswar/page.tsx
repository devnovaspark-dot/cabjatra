import React from "react";
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata: Metadata = {
  title: {
    absolute: "Cab service in Bhubaneswar | Cabjatra",
  },
  description:
    "Book reliable cab service in Bhubaneswar with Cabjatra. Enjoy convenient local rides, airport transfers, and outstation trips with easy booking.",
  keywords: [
    "Cab service in Bhubaneswar",
  ],
  alternates: {
    canonical: "https://www.cabjatra.com/cab-service-in-bhubaneswar",
  },
};

export default function CabServiceInBhubaneswarPage() {
  return (
    <ServiceDetailPage
      title="Cab Service in Bhubaneswar"
      subtitle="Airport drops at BBI, daily office rides to Infocity, and weekend trips to Puri and Konark. Every car has AC, every driver is verified, and you never pay surge charges."
      heroHeadline="Cab Service in Bhubaneswar"
      heroSubtitle="Airport drops at BBI, daily office rides to Infocity, and weekend trips to Puri and Konark. Every car has AC, every driver is verified, and you never pay surge charges."
      tagline="Every car has AC, every driver is verified, and you never pay surge charges"
      badge="Bhubaneswar City & Airport Cabs · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner copy 2.webp"
      heroPills={[
        "Yellow-board commercial cars",
        "No surge charges",
        "AC for front and back seats",
        "Flight tracking for airport pickups",
      ]}
      ctaBookButtonText="Book Your Cab Today"
      secondaryCtaText="Chat on WhatsApp, 24 hours a day"
      heroAssurances={[
        "Driver fixed in advance",
        "Car fixed in advance",
        "No last-minute cancellation",
        "Clear rates",
      ]}
      fleetBadge="Our Cars"
      fleetTitle="Choose the Right Cab for Your Trip"
      fleetSubtitle="Every car is a yellow-board commercial taxi with working AC, and we keep it clean for every trip. Pick the size that suits your family and your luggage."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "A smooth ride on the highway, soft seats and a good-sized boot. Right for BBI airport drops and the Bhubaneswar, Puri and Konark circuit.",
        seats: "4 seats",
        bags: "3 bags",
        acStat: "AC front & back",
        bullets: [
          "Extra legroom in the back seat, cleaned before every ride",
          "Boot space for 3 big suitcases",
          "No extra charge at peak hours",
        ],
        ctaText: "Book Prime Sedan",
      }}
      suvOverride={{
        ribbon: "Most booked for family tours and temple trips",
        topTag: "Family Class",
        priceTag: "Fixed Fare",
        statusTag: "Car Confirmed",
        acTag: "Separate AC for Back Rows",
        models: "Toyota Innova Crysta, Maruti Ertiga",
        desc: "Comfortable captain seats, a smooth ride and its own AC for the back rows. A good choice when you're travelling with elderly parents or going to Puri with the whole family.",
        seats: "7 seats",
        bags: "4 to 5 bags",
        acStat: "Rear AC",
        bullets: [
          "Captain seats with armrests",
          "High ground clearance for beach and village roads",
          "Room for suitcases and Mahaprasad boxes",
        ],
        ctaText: "Book Innova Crysta",
      }}
      tempoOverride={{
        topTag: "Group Travel",
        priceTag: "Custom Quote",
        statusTag: "For Pilgrim Groups and Weddings",
        acTag: "Full Cabin AC",
        models: "Force Urbania, 12 to 17 seats",
        desc: "A high roof so you can stand inside, push-back seats and wide windows. Built for long family tours, pilgrim groups and wedding parties.",
        seats: "12 to 17 seats",
        bags: "10+ bags",
        acStat: "Roof AC",
        bullets: [
          "Push-back seats with reading lights",
          "Big luggage space at the back for group bags",
          "Driver used to long highway and pilgrimage routes",
        ],
        ctaText: "Get a Group Quote",
      }}
      qualityAssuranceCards={[
        {
          title: "Yellow-board plates",
          desc: "Every car has a commercial permit and passenger insurance.",
        },
        {
          title: "0% cancellation",
          desc: "Your driver and car are fixed before the trip.",
        },
        {
          title: "AC on every trip",
          desc: "Cool from pickup to drop.",
        },
        {
          title: "Pay per kilometre",
          desc: "One clear per-km rate. No surge on top.",
        },
      ]}
      overview="Airport drops at BBI, daily office rides to Infocity, and weekend trips to Puri and Konark. Every car has AC, every driver is verified, and you never pay surge charges."
      routesBadge="Popular Routes"
      routesSectionTitle="Popular Routes and Approximate Fares"
      routesSectionSubtitle="Here are rough fares for the routes people book most. Book ahead and get instant confirmation. We don't raise prices at busy hours, which keeps this an affordable taxi service in Bhubaneswar for daily rides and weekend trips."
      routeFares={[
        {
          route: "BBI Airport ⇄ Master Canteen / Old Town",
          distance: "12 km approx",
          approxDuration: "25–35 Mins",
          sedanEstimate: "₹450 - ₹550",
          suvEstimate: "₹750 - ₹900",
        },
        {
          route: "BBI Airport ⇄ Patia / Infocity / KIIT",
          distance: "18 km approx",
          approxDuration: "35–50 Mins",
          sedanEstimate: "₹550 - ₹700",
          suvEstimate: "₹950 - ₹1,150",
        },
        {
          route: "Bhubaneswar ⇄ Puri Golden Beach (One-Way)",
          distance: "60 km approx",
          approxDuration: "1 hr 20 min Direct",
          sedanEstimate: "₹1,650 - ₹1,950",
          suvEstimate: "₹2,600 - ₹3,000",
        },
        {
          route: "Bhubaneswar ⇄ Kataka Badambadi / CDA",
          distance: "28 km approx",
          approxDuration: "40 min via NH-16",
          sedanEstimate: "₹850 - ₹1,050",
          suvEstimate: "₹1,400 - ₹1,650",
        },
      ]}
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why Book with Us?"
      whyChooseSubtitle="Most people looking for the best cab service in Bhubaneswar want two simple things. A driver who actually turns up, and a fare that doesn't change at the last minute. That's what Cabjatra gives you, with verified drivers and clean AC cars."
      whyUsPoints={[
        {
          title: "Flight Tracking at BBI",
          desc: "Flight running late? Your driver will know. We follow flights landing at Bhubaneswar airport, and the driver waits for you at no extra charge. That makes us a dependable Bhubaneswar airport taxi for late-night and early-morning flights.",
          image: "/images/Live Flight Tracking.webp",
          tag: "Live flight tracking",
          badge: "Live flight tracking",
        },
        {
          title: "No Last-Minute Cancelling",
          desc: "Our drivers don't cancel at the last minute, so you're never left standing outside with your bags. Every booking gets its own car and driver, fixed in advance.",
          image: "/images/No Cancelling.webp",
          tag: "0% cancellation",
          badge: "0% cancellation",
        },
        {
          title: "Clear Per-Kilometre Charges",
          desc: "There's no surge and no sudden price jump. Your car is fixed when you book, and you pay a clear per-km rate at the end of the trip.",
          image: "/images/Clear Kilometre Charges.webp",
          tag: "No surge charges",
          badge: "No surge charges",
        },
      ]}
      cabjatraBadge="100% Commercial Cars · Our Recommended Standard"
      cabjatraTitle="Cabjatra Cab Service"
      cabjatraSubtitle="A real dispatch team handles every booking, 24 hours a day."
      cabjatraCtaText="Book with Assured Dispatch"
      cabjatraPoints={[
        {
          factor: "DRIVER CANCELLATION RATE",
          text: "0% (pre-allocated)",
        },
        {
          factor: "PEAK & MIDNIGHT SURGE",
          text: "No surge (clear per-km charges)",
        },
        {
          factor: "FLEET REGISTRATION",
          text: "100% Commercial Yellow-Board Cars",
        },
        {
          factor: "AIR CONDITIONING",
          text: "AC for front and back seats",
        },
        {
          factor: "ADVANCE BOOKING CERTAINTY",
          text: "Driver and car fixed in advance",
        },
        {
          factor: "SUPPORT & DISPATCH DESK",
          text: "24/7 Human Support (Phone and WhatsApp)",
        },
      ]}
      genericBadge="App-Based Booking"
      genericTitle="Regular Ride-Hailing Apps"
      genericSubtitle="Many app drivers are good. But cancellations and price jumps are common, especially at busy times."
      genericPoints={[
        {
          factor: "DRIVER CANCELLATION RATE",
          text: "Regular (30–40% at peak times)",
        },
        {
          factor: "PEAK & MIDNIGHT SURGE",
          text: "Up to 2.5x sudden price jumps",
        },
        {
          factor: "FLEET REGISTRATION",
          text: "Mixed and uncontrolled private cars",
        },
        {
          factor: "AIR CONDITIONING",
          text: "Inconsistent AC & offline negotiation",
        },
        {
          factor: "ADVANCE BOOKING CERTAINTY",
          text: "Uncertain (driver searched 15 mins prior)",
        },
        {
          factor: "SUPPORT & DISPATCH DESK",
          text: "Automated chatbot support only",
        },
      ]}
      genericFooterNote="At busy times, more rides get cancelled and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Booking takes a couple of minutes, and we make sure your car reaches on time."
      customSteps={[
        {
          num: "001",
          title: "Choose Your Route and Car",
          desc: "Enter your pickup point, date and the car you want: sedan, SUV or Tempo Traveller.",
          badge: "Pickup and drop at your door",
        },
        {
          num: "002",
          title: "Get Instant Confirmation",
          desc: "Our booking team confirms your trip and fixes your car and driver. Your booking details come to you on WhatsApp.",
          badge: "Driver assigned 2 hours before pickup",
        },
        {
          num: "003",
          title: "Ride in a Clean AC Car",
          desc: "Your driver reaches 15 minutes early, with the AC already on. Pay by UPI or cash when the trip ends.",
          badge: "No confusion about charges",
        },
      ]}
      charterClarityTitle="What Your Fare Covers"
      charterClaritySubtitle="No surprise costs and no bargaining with the driver. You'll know what's covered before you start."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your quote."
      inclusions={[
        "Private AC commercial car (Dzire, Etios or Innova Crysta)",
        "A driver who knows the Puri temple rules, timings and parking",
        "Extra waiting time for temple darshan and beach visits",
        "Pickup from your hotel, resort or ashram in Bhubaneswar",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only what's actually spent, with a receipt, for things like parking and entry."
      exclusions={[
        "Puri temple car parking fee (paid at the gate)",
        "OTDC boat ride at Chilika or Satapada",
        "Guide fees and temple donations",
      ]}
      exclusionsFooter="Pay by UPI or cash"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Office-goers, pilgrim families and tourists share how their trips went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers"
      bookingCategoryKey="bhubaneswar"
      faqBadge="Affordable Taxi Service Bhubaneswar"
      faqSectionTitle="Frequently Asked Questions About Cab Service in Bhubaneswar"
      serviceFaq={[
        {
          q: "When should I book a cab for Bhubaneswar Airport (BBI)?",
          a: "Book at least 2 to 4 hours before your flight lands or before you need to leave for the airport. For very early or late-night flights, book a day before. We track your flight, so if it's late, your driver waits at no extra cost.",
        },
        {
          q: "Can I book a car in Bhubaneswar for temple sightseeing?",
          a: "Yes. Book a car for a few hours to visit Lingaraj, Mukteswar and other temples in the city, or take it for a full day to Puri and Konark. Our drivers know the temple timings and where to park.",
        },
        {
          q: "How do I pay?",
          a: "You can pay by UPI or cash when the trip ends. We take a small advance only after your car and driver are confirmed.",
        },
        {
          q: "Do you offer car rental in Bhubaneswar by the hour or for a full day?",
          a: "Yes. Choose an hourly package, like 8 hours and 80 km, or hire the car for the whole day. The car and driver stay with you for all your stops.",
        },
        {
          q: "Is your taxi service in Bhubaneswar available at night?",
          a: "Yes, our booking desk works 24 hours. Call or WhatsApp us for a late-night airport pickup or an early-morning railway station drop.",
        },
        {
          q: "Are tolls included in the fare?",
          a: "Yes, tolls are included for the routes listed on this page. Puri temple parking, boat rides and guide fees are paid separately, at actual cost.",
        },
        {
          q: "Which places outside Bhubaneswar do you cover?",
          a: "Puri, Konark, Cuttack, Chilika and Satapada are our most booked trips. For any other place in Odisha, send us your route on WhatsApp and we'll share a quote.",
        },
      ]}
      whatsappHelpText="Have a question about early morning pickups, stops on the way or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmTitle="Ready to Book Your Cab Service in Bhubaneswar?"
      readyToConfirmSubtitle="Send us your route and travel date. Our team will fix a clean yellow-board car for you and share your driver's details on WhatsApp straight away."
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmCtaText="Book Your Cab Now"
      readyToConfirmCallPrefix="Call Us:"
      readyToConfirmFooterPills={[
        "100% commercial cars",
        "No surge pricing",
        "Fixed, clear fares",
      ]}
    />
  );
}
