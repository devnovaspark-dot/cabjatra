import React from "react";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata = {
  title: "Outstation Cabs Odisha — CABJATRA Intercity Cab Service",
  description:
    "Reliable one-way and round-trip outstation cabs from Bhubaneswar, Puri, and Kataka. Experienced highway drivers, clean AC cars, and transparent fixed-fare billing.",
};

export default function OutstationCabsPage() {
  return (
    <ServiceDetailPage
      title="Outstation Cab Service in Odisha"
      heroHeadline="Outstation Cab Service in Odisha"
      heroSubtitle="Going to Puri for darshan, to Sambalpur for work, or to Chilika for the weekend? Our intercity cab service in Odisha gets you there in a clean AC car with a driver who knows the highway, at a fare fixed before you leave."
      subtitle="Going to Puri for darshan, to Sambalpur for work, or to Chilika for the weekend? Our intercity cab service in Odisha gets you there in a clean AC car with a driver who knows the highway, at a fare fixed before you leave."
      tagline="Clean AC cars with experienced highway drivers at a fare fixed before you leave"
      badge="Intercity & One-Way Trips · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner copy 7.webp"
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
      fleetSubtitle="Long drives need a car you can sit in for hours. Our outstation taxi service in Odisha uses only yellow-board commercial cars with working AC, checked and cleaned before every trip."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "Soft seats, a steady highway ride, and a good-sized boot. Right for couples, small families, and work trips between cities.",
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
        desc: "Captain seats, a comfortable ride, and its own AC for the back rows. The easy choice for a long drive with elderly parents or a full family.",
        seats: "7 seats",
        bags: "4 to 5 bags",
        acStat: "Rear AC",
        bullets: [
          "Captain seats with armrests",
          "High ground clearance for village and ghat roads",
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
        desc: "A high roof so you can stand inside, push-back seats, and wide windows. Made for pilgrim groups, big family tours, and wedding parties.",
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
          desc: "Cool from pickup to drop, even on a 5-hour drive.",
        },
        {
          title: "Pay per kilometre",
          desc: "One clear per-km rate. No surge on top.",
        },
      ]}
      overview="Going to Puri for darshan, to Sambalpur for work, or to Chilika for the weekend? Our intercity cab service in Odisha gets you there in a clean AC car with a driver who knows the highway, at a fare fixed before you leave."
      routesBadge="Popular Routes"
      routesSectionTitle="Popular Outstation Routes and Approximate Fares"
      routesSectionSubtitle="Book a round-trip cab service in Odisha for a day out to Puri, Konark or Chilika, or go one way for longer drives like Sambalpur. Here are rough fares for the trips people book most. There's no surge pricing, and you'll get confirmation straight away."
      routeFares={[
        {
          route: "Bhubaneswar ⇄ Puri (Round Trip)",
          distance: "130 km approx",
          approxDuration: "Full Day / 8-10 Hrs",
          sedanEstimate: "₹1,850 - ₹2,100",
          suvEstimate: "₹2,750 - ₹3,100",
        },
        {
          route: "Bhubaneswar ⇄ Konark & Marine Drive",
          distance: "145 km approx",
          approxDuration: "Full Day / 8-10 Hrs",
          sedanEstimate: "₹1,950 - ₹2,250",
          suvEstimate: "₹2,850 - ₹3,300",
        },
        {
          route: "Bhubaneswar ⇄ Chilika Lake (Satapada)",
          distance: "210 km approx",
          approxDuration: "Full Day / 9-11 Hrs",
          sedanEstimate: "₹2,650 - ₹2,950",
          suvEstimate: "₹3,850 - ₹4,300",
        },
        {
          route: "Bhubaneswar ⇄ Sambalpur (One-Way)",
          distance: "280 km approx",
          approxDuration: "5 hr 30 min",
          sedanEstimate: "₹4,200 - ₹4,600",
          suvEstimate: "₹6,100 - ₹6,800",
        },
      ]}
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why Travellers Choose Our Outstation Cabs"
      whyChooseSubtitle="App cabs often cancel long trips or raise the fare when it's busy. When you book a private cab for outstation travel with Cabjatra, your trip is scheduled, your driver is verified, and your car is clean with the AC on."
      whyUsPoints={[
        {
          title: "Experienced Highway Drivers",
          desc: "Our outstation drivers have 5+ years of driving on NH-16, NH-316 and Odisha's coastal state highways, with clean safety records.",
          image: "/images/Seasoned Highway Drivers.webp",
          tag: "Extra time planned for delays",
          badge: "Extra time planned for delays",
        },
        {
          title: "Clear Kilometre and Toll Charges",
          desc: "No hidden charges. You get a fixed fare for the route, the driver allowance (batta) is told upfront, and tolls are worked out exactly, so nothing surprises you at the end of the trip.",
          image: "/images/Clear Kilometre & Toll Transparency.webp",
          tag: "Fixed, clear fares",
          badge: "Fixed, clear fares",
        },
        {
          title: "Stop for Sightseeing on the Way",
          desc: "Take your time for tender coconut water, roadside tea, a quick temple visit or photos along Marine Drive. Fares are fixed, so there's no meter ticking while you stop.",
          image: "/images/Flexible Sightseeing Halts.webp",
          tag: "Transparent fixed fares",
          badge: "Transparent fixed fares",
        },
      ]}
      cabjatraBadge="Odisha Commercial Fleet · Our Recommended Standard"
      cabjatraTitle="Cabjatra Cab Service"
      cabjatraSubtitle="A real booking desk handles every trip, 24 hours a day."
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
      genericSubtitle="Many app drivers are good. But for long trips, drivers often refuse or cancel, and fares can jump."
      genericPoints={[
        {
          factor: "Driver cancellation",
          text: "Common, especially for long or one-way trips",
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
      genericFooterNote="On long trips and at busy times, more rides get cancelled, and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Outstation cab booking in Odisha with Cabjatra takes three short steps."
      customSteps={[
        {
          num: "001",
          title: "Choose Your Route and Car",
          desc: "Enter your pickup city, where you're going, the date, and whether it's one way or a round trip. Then pick a sedan, SUV or Tempo Traveller.",
          badge: "Booking details sent on WhatsApp",
        },
        {
          num: "002",
          title: "Get Instant Confirmation",
          desc: "Our booking desk confirms your trip and assigns a commercial car to you. Your booking voucher comes on WhatsApp.",
          badge: "Driver assigned 2 hours before pickup",
        },
        {
          num: "003",
          title: "Ride in a Cool AC Car",
          desc: "Your driver reaches 15 minutes early with the AC already on. Pay by UPI or cash when you're dropped off.",
          badge: "On-time pickup at your door",
        },
      ]}
      charterClarityTitle="What Your Fare Covers"
      charterClaritySubtitle="No surprise costs and no bargaining with the driver on the highway. You'll know what's covered before you leave."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your quote."
      inclusions={[
        "Driver allowance (batta) for standard outstation packages",
        "AC sedan or SUV with plenty of boot space",
        "Help with toll payments and route planning",
        "Doorstep pickup and drop at your hotel or home",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only what's actually spent, with a receipt for each charge."
      exclusions={[
        "Highway tolls (as per toll receipt)",
        "Parking fees",
        "State monument entry tickets and boat rides",
        "Night driving allowance if the trip runs past 10 PM",
      ]}
      exclusionsFooter="Pay by UPI or cash"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Families, pilgrims and business travellers share how their trips out of the city went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers"
      bookingCategoryKey="outstation"
      faqSectionTitle="Questions About Our Outstation Cab Service in Odisha"
      serviceFaq={[
        {
          q: "Are tolls and parking included in the fare?",
          a: "Yes, tolls are included for the routes listed on this page. Parking, monument tickets, and boat rides are paid separately, at actual cost.",
        },
        {
          q: "Can I book a one-way drop to Puri or Cuttack?",
          a: "Yes. Our one-way cab service in Odisha covers drops to Puri, Cuttack and other cities. Pick \"one way\" when you book, and you'll see the fare before you confirm.",
        },
        {
          q: "What's the difference between a one-way and a round trip?",
          a: "A one-way trip drops you at your destination and ends there. A round trip brings you back the same day, and the driver waits while you visit. For day trips to Puri, Konark or Chilika, a round trip usually works out better.",
        },
        {
          q: "Do I need to pay for the driver's food or stay?",
          a: "The driver allowance is part of your fare. If your trip runs past 10 PM, a night driving allowance is added.",
        },
        {
          q: "How early should I book an outstation cab?",
          a: "Book at least a day ahead for long trips, and earlier during festival time like Rath Yatra. You'll get instant confirmation, and your driver is assigned 2 hours before pickup.",
        },
      ]}
      whatsappHelpText="Have a question about early morning starts, stops on the way, or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmTitle="Ready to Book Your Outstation Cab Service in Odisha?"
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
