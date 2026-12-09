import React from "react";
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata: Metadata = {
  title: {
    absolute: "Cab service in Puri | Cabjatra",
  },
  description:
    "Need a cab in Puri? Choose Cabjatra for convenient, comfortable travel, whether you’re exploring local attractions or arranging a transfer or day trip.",
  keywords: [
    "Cab service in Puri",
  ],
  alternates: {
    canonical: "https://www.cabjatra.com/cab-service-in-puri",
  },
};

export default function CabServiceInPuriPage() {
  return (
    <ServiceDetailPage
      title="Cab Service in Puri"
      subtitle="Darshan at Jagannath Temple, a drive along Marine Drive to Konark, or a day out at Chilika. Your driver knows the temple roads and parking, so you spend your time at the temple, not stuck in traffic."
      heroHeadline="Cab Service in Puri"
      heroSubtitle="Darshan at Jagannath Temple, a drive along Marine Drive to Konark, or a day out at Chilika. Your driver knows the temple roads and parking, so you spend your time at the temple, not stuck in traffic."
      tagline="Your driver knows the temple roads and parking, so you spend your time at the temple, not stuck in traffic"
      badge="Puri Dham & Coastal Trips · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner copy 4.webp"
      heroPills={[
        "Yellow-board commercial cars",
        "No surge charges",
        "AC for front and back seats",
        "Flight tracking for airport pickups",
      ]}
      ctaBookButtonText="Reserve Your Cab Now"
      secondaryCtaText="WhatsApp Us, 24/7"
      heroAssurances={[
        "Driver fixed in advance",
        "Car fixed in advance",
        "No last-minute cancellation",
        "Clear rates",
      ]}
      fleetBadge="Our Cars"
      fleetTitle="Choose the Right Cab for Your Trip"
      fleetSubtitle="Every car is a yellow-board commercial taxi with working AC, kept clean for every trip. Pick the size that suits your family and your luggage."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "Soft seats, a smooth ride and a good-sized boot. Right for couples and small families doing temple darshan or a beach evening.",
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
        desc: "Captain seats, a comfortable ride and its own AC for the back rows. A good pick when elderly parents are with you, or the whole family is visiting Puri.",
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
        desc: "A high roof so you can stand inside, push-back seats and wide windows. Made for pilgrim groups, big family tours and wedding parties.",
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
      overview="Darshan at Jagannath Temple, a drive along Marine Drive to Konark, or a day out at Chilika. Your driver knows the temple roads and parking, so you spend your time at the temple, not stuck in traffic."
      routesBadge="Popular Routes"
      routesSectionTitle="Popular Routes and Approximate Fares"
      routesSectionSubtitle="Rough fares for the trips people book most from Puri. Our taxi service in Puri has no surge pricing, so the fare you see is close to what you'll pay, even during Rath Yatra rush. Book ahead and get your confirmation straight away."
      routeFares={[
        {
          route: "Puri Hotels ⇄ Lord Jagannath Temple & Golden Beach",
          distance: "Local Circuit (4 Hrs / 40 Km)",
          approxDuration: "Half Day Circuit",
          sedanEstimate: "₹950 - ₹1,200",
          suvEstimate: "₹1,550 - ₹1,900",
        },
        {
          route: "Puri ⇄ Konark Sun Temple & Marine Drive (Return)",
          distance: "75 km round trip",
          approxDuration: "4–6 Hrs with Waiting",
          sedanEstimate: "₹1,550 - ₹1,850",
          suvEstimate: "₹2,350 - ₹2,750",
        },
        {
          route: "Puri ⇄ Satapada Chilika Lake (Dolphin Sanctuary)",
          distance: "100 km round trip",
          approxDuration: "6–8 Hrs Full Day",
          sedanEstimate: "₹2,100 - ₹2,450",
          suvEstimate: "₹3,100 - ₹3,600",
        },
        {
          route: "Puri ⇄ Bhubaneswar BBI Airport / Station (One-Way)",
          distance: "62 km approx",
          approxDuration: "1 hr 25 min via NH-316",
          sedanEstimate: "₹1,650 - ₹1,950",
          suvEstimate: "₹2,600 - ₹3,050",
        },
      ]}
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why Pilgrims Call Us the Best Cab Service in Puri"
      whyChooseSubtitle="In Puri, a good cab comes down to small things. The driver should know where to drop you near the temple, wait while you finish darshan, and not rush your parents. That's how we work."
      whyUsPoints={[
        {
          title: "Drop Close to the Temple",
          desc: "Traffic near Grand Road gets heavy, and private cars can't go right up to Singhadwara. Our drivers know the nearest drop points and parking lots, so you walk less and find your car easily after darshan.",
          image: "/images/parking mastery.webp",
          tag: "Temple route know-how",
          badge: "Temple route know-how",
        },
        {
          title: "Easy for Elders and Pilgrims",
          desc: "Captain seats, rear AC and a driver who helps with bags. We go at your pace, with stops for tea, washrooms or a short rest.",
          image: "/images/senior citizen.webp",
          tag: "Senior-friendly rides",
          badge: "Senior-friendly rides",
        },
        {
          title: "Stop Wherever You Like on Marine Drive",
          desc: "Want to stop at Chandrabhaga Beach or Ramachandi Temple on the way to Konark? Just tell your driver. Waiting time is part of the round-trip fare.",
          image: "/images/marine drive.webp",
          tag: "Flexible stops",
          badge: "Flexible stops",
        },
      ]}
      cabjatraBadge="Odisha Commercial Fleet · Our Recommended Standard"
      cabjatraTitle="Cabjatra Cab Service"
      cabjatraSubtitle="If you're looking for the best taxi service in Puri, here's how we compare. A real booking desk handles every trip, 24 hours a day."
      cabjatraCtaText="Book a Confirmed Cab"
      cabjatraPoints={[
        {
          factor: "Driver cancellation",
          text: "0%, because the driver is fixed before your trip",
        },
        {
          factor: "Peak and late-night fares",
          text: "No surge, same per-km rate at any hour",
        },
        {
          factor: "Type of car",
          text: "100% yellow-board commercial cars",
        },
        {
          factor: "AC",
          text: "AC on for the whole trip",
        },
        {
          factor: "Booking",
          text: "Car confirmed instantly",
        },
        {
          factor: "Help",
          text: "Real people on phone and WhatsApp, 24/7",
        },
      ]}
      genericBadge="App-Based Booking"
      genericTitle="Regular Ride-Hailing Apps"
      genericSubtitle="Many app drivers are good. But in a busy pilgrim town, cancellations and sudden price jumps are common."
      genericPoints={[
        {
          factor: "Driver cancellation",
          text: "Common at peak hours",
        },
        {
          factor: "Peak and late-night fares",
          text: "Fares can jump suddenly",
        },
        {
          factor: "Type of car",
          text: "Car quality changes from ride to ride",
        },
        {
          factor: "AC",
          text: "Sometimes refused, or the driver asks extra for it",
        },
        {
          factor: "Booking",
          text: "Hard to be sure of a car for an early start",
        },
        {
          factor: "Help",
          text: "Mostly chatbots, hard to reach a person",
        },
      ]}
      genericFooterNote="At busy times, more rides get cancelled and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Booking takes three short steps, and your car is outside your hotel on time."
      customSteps={[
        {
          num: "001",
          title: "Choose Your Route and Car",
          desc: "Enter your pickup point, where you want to go, the date, and the car you want: sedan, SUV or Tempo Traveller.",
          badge: "Booking details sent on WhatsApp",
        },
        {
          num: "002",
          title: "Get Instant Confirmation",
          desc: "Our booking desk confirms your trip right away and assigns a commercial car to you. Your driver is fixed 2 hours before pickup.",
          badge: "Driver assigned 2 hours before pickup",
        },
        {
          num: "003",
          title: "Ride in a Cool AC Car",
          desc: "Your driver reaches 15 minutes early with the AC already running. Pay by UPI or cash at drop-off.",
          badge: "On-time pickup at your door",
        },
      ]}
      charterClarityTitle="What Your Fare Covers"
      charterClaritySubtitle="No surprise costs and no bargaining with the driver. You'll know what's covered before the trip starts."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your quote."
      inclusions={[
        "Private AC commercial car (Dzire, Etios or Innova Crysta)",
        "An experienced driver who knows Puri's temple routes",
        "Waiting time while you do darshan or spend time at the beach",
        "Doorstep pickup from your hotel, dharamshala or home in Puri",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only what's actually spent, with a receipt for each charge."
      exclusions={[
        "Temple area parking fee (paid at the gate)",
        "OTDC boat tickets at Chilika",
        "Guide fees, pandit dakshina and temple offerings",
      ]}
      exclusionsFooter="Pay by UPI or cash"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Pilgrim families, tourists and business travellers share how their Puri trips went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers"
      bookingCategoryKey="puri"
      faqSectionTitle="Questions About Our Cab Service in Puri"
      serviceFaq={[
        {
          q: "Can the cab drop us near the Jagannath Temple gate?",
          a: "Your driver will drop you as close as cars are allowed, usually a short walk from Singhadwara. On busy days and during festivals, police may stop cars further away, and your driver will tell you the nearest point.",
        },
        {
          q: "Can I book a round trip to Konark with waiting time?",
          a: "Yes. The Puri to Konark return trip covers about 75 km and includes 4 to 6 hours with waiting. You can stop at Chandrabhaga Beach or Ramachandi Temple on the way.",
        },
        {
          q: "Is the AC on for the whole trip?",
          a: "Yes. The AC stays on from pickup to drop, including while the car waits for you outside the temple.",
        },
        {
          q: "Will I be charged extra or face a cancellation at peak time?",
          a: "No. Your car and driver are fixed in advance, and we don't use surge pricing. The fare you're quoted is the fare for that route.",
        },
        {
          q: "Do you offer car rental in Puri by the hour?",
          a: "Yes. Pick a 4-hour, 8-hour or 12-hour package. The car and driver stay with you for all your stops, from the temple and the beach to shopping at Swargadwar.",
        },
        {
          q: "How do I book and pay?",
          a: "Book on the website or on WhatsApp. We confirm your trip and send the driver's details. You pay a small advance after confirmation and the rest by UPI or cash at drop-off.",
        },
      ]}
      whatsappHelpText="Have a question about early morning darshan, stops on the way or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmTitle="Ready to Book Your Cab Service in Puri?"
      readyToConfirmSubtitle="Send us your route and travel date. We'll fix a clean yellow-board car for you and share your driver's details on WhatsApp right away."
      readyToConfirmCtaText="Reserve Your Cab Now"
      readyToConfirmCallPrefix="Call Us:"
      readyToConfirmFooterPills={[
        "100% commercial cars",
        "No surge pricing",
        "Fixed, clear fares",
      ]}
    />
  );
}
