import React from "react";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata = {
  title: {
    absolute: "Local Cab Service in Bhubaneswar | Cabjatra",
  },
  description:
    "Need a cab in Bhubaneswar? Choose Cabjatra for convenient local rides, dependable service, and a simple way to get around the city.",
};

export default function LocalCityRidesPage() {
  return (
    <ServiceDetailPage
      title="Local Cab Service in Bhubaneswar"
      heroHeadline="Local Cab Service in Bhubaneswar"
      heroSubtitle="Office in Infocity, a check-up at AIIMS, or a train to catch at the station? Book a ride across the city with a driver who won't cancel at the last minute. Take a single trip, or keep the car for a few hours."
      subtitle="Office in Infocity, a check-up at AIIMS, or a train to catch at the station? Book a ride across the city with a driver who won't cancel at the last minute. Take a single trip, or keep the car for a few hours."
      tagline="Book a ride across the city with a driver who won't cancel at the last minute"
      badge="City Rides · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner copy 6.webp"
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
      fleetSubtitle="Our city taxi service in Bhubaneswar uses only yellow-board commercial cars with working AC, kept clean for every ride. Pick the size that suits the people and bags you're carrying."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "Soft seats, a smooth ride, and a good-sized boot. Right for daily office rides, hospital visits and station drops.",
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
        ribbon: "Most booked for family outings",
        topTag: "Family Class",
        priceTag: "Fixed Fare",
        statusTag: "Car Confirmed",
        acTag: "Separate AC for Back Rows",
        models: "Toyota Innova Crysta, Maruti Ertiga",
        desc: "Captain seats, a comfortable ride, and its own AC for the back rows. The easy choice when elderly parents or the whole family are going along.",
        seats: "7 seats",
        bags: "4 to 5 bags",
        acStat: "Rear AC",
        bullets: [
          "Captain seats with armrests",
          "Easy to get in and out of for elders",
          "Plenty of space for shopping bags and suitcases",
        ],
        ctaText: "Book Innova Crysta",
      }}
      tempoOverride={{
        topTag: "Group Travel",
        priceTag: "Custom Quote",
        statusTag: "For Weddings and Events",
        acTag: "Full Cabin AC",
        models: "Force Urbania, 12 to 17 seats",
        desc: "A high roof so you can stand inside, push-back seats and wide windows. Good for wedding guests, office groups, and family functions in the city.",
        seats: "12 to 17 seats",
        bags: "10+ bags",
        acStat: "Roof AC",
        bullets: [
          "Push-back seats with reading lights",
          "Big luggage space at the back",
          "Experienced driver for group trips",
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
      overview="Office in Infocity, a check-up at AIIMS, or a train to catch at the station? Book a ride across the city with a driver who won't cancel at the last minute. Take a single trip, or keep the car for a few hours."
      routesBadge="Popular Routes"
      routesSectionTitle="Popular City Routes and Approximate Fares"
      routesSectionSubtitle="Rough fares for the rides people book most inside Bhubaneswar. Our local taxi service in Bhubaneswar has no surge pricing, so office-hour rides cost the same as any other time. Book ahead and get your confirmation straight away."
      routeFares={[
        {
          route: "Patia Infocity ⇄ Master Canteen (Railway Station)",
          distance: "14 km",
          approxDuration: "30 - 40 min",
          sedanEstimate: "₹450 - ₹550",
          suvEstimate: "₹750 - ₹900",
        },
        {
          route: "Saheed Nagar ⇄ AIIMS Bhubaneswar / Khandagiri",
          distance: "12 km",
          approxDuration: "25 - 35 min",
          sedanEstimate: "₹400 - ₹500",
          suvEstimate: "₹700 - ₹850",
        },
        {
          route: "Bhubaneswar Jaydev Vihar ⇄ Kataka Badambadi",
          distance: "26 km",
          approxDuration: "45 min",
          sedanEstimate: "₹750 - ₹900",
          suvEstimate: "₹1,200 - ₹1,400",
        },
      ]}
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why People Pick Our Local Cab Service in Bhubaneswar"
      whyChooseSubtitle="App cabs often cancel at the last minute or raise the fare at rush hour. With Cabjatra, your ride is scheduled, your driver is verified, and your car is clean with the AC on."
      whyUsPoints={[
        {
          title: "Your Car Is Fixed Once You Book",
          desc: "Once your ride is confirmed, a car from our local fleet is set aside for you. No driver will refuse the trip at the last minute or ask you to pay extra in cash.",
          image: "/images/Guaranteed Car Allocation.webp",
          tag: "Extra time planned for delays",
          badge: "Extra time planned for delays",
        },
        {
          title: "Clean Cars, Every Ride",
          desc: "We keep every car clean. Seats are fresh, the AC works properly, and no one smokes inside.",
          image: "/images/Spotless Sanitized Interiors.webp",
          tag: "0% cancellation",
          badge: "0% cancellation",
        },
        {
          title: "On Time for Early and Late Rides",
          desc: "Catching the 5:30 AM Vande Bharat Express, or heading home after a late family dinner? Book ahead and your car will be there on time.",
          image: "/images/Punctual Morning & Night Pickups.webp",
          tag: "Fixed, clear fares",
          badge: "Fixed, clear fares",
        },
      ]}
      cabjatraBadge="Odisha Commercial Fleet · Our Recommended Standard"
      cabjatraTitle="Cabjatra Cab Service"
      cabjatraSubtitle="A real booking desk handles every ride, 24 hours a day."
      cabjatraCtaText="Book a Confirmed Cab"
      cabjatraPoints={[
        {
          factor: "Driver cancellation",
          text: "0%, because the driver is fixed before your ride",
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
          text: "AC on for the whole ride",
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
      genericSubtitle="Many app drivers are good. But cancellations and sudden price jumps are common at office hours."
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
          text: "You may wait a long time while the app looks for a driver",
        },
        {
          factor: "Help",
          text: "Mostly chatbots, hard to reach a person",
        },
      ]}
      genericFooterNote="At busy times, more rides get cancelled, and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Local cab booking in Bhubaneswar with Cabjatra takes three short steps, and we make sure your pickup is on time."
      customSteps={[
        {
          num: "001",
          title: "Choose Your Route and Car",
          desc: "Enter your pickup address, where you're going, the date, and the car you want: sedan, SUV or Tempo Traveller.",
          badge: "Booking details sent on WhatsApp",
        },
        {
          num: "002",
          title: "Get Instant Confirmation",
          desc: "Our booking desk confirms your ride and assigns a commercial car to you. Your booking voucher comes on WhatsApp.",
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
      charterClaritySubtitle="No surprise costs and no bargaining with the driver. You'll know what's covered before the ride starts."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your quote."
      inclusions={[
        "An AC hatchback or sedan with a driver, booked for your time slot",
        "Doorstep pickup from your home, apartment, hospital or hotel",
        "Driver's name and number shared 20 minutes before pickup",
        "A direct ride from pickup to drop",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only for what's extra, with a receipt where there is one."
      exclusions={[
        "Extra stops or detours you didn't ask for at booking",
        "Waiting at stops on the way beyond 15 minutes",
        "Municipal toll tax if your route crosses a special toll barrier",
      ]}
      exclusionsFooter="Pay by UPI or cash at drop-off"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Office-goers, families, and visitors share how their rides went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers · Google Reviews verified"
      bookingCategoryKey="local"
      faqSectionTitle="Questions About Our Local Cab Service in Bhubaneswar"
      serviceFaq={[
        {
          q: "How far in advance should I book a local city ride?",
          a: "Book at least 2 to 4 hours before you need the car. For early morning trains or flights, book the evening before. You'll get confirmation straight away, and your driver is assigned 2 hours before pickup.",
        },
        {
          q: "Does the driver ask for extra cash beyond the fare?",
          a: "No. You pay the fare you were quoted, by UPI or cash at drop-off. Extra charges only apply for things you ask for later, like an added stop or waiting beyond 15 minutes.",
        },
        {
          q: "Do you offer hourly cab rental in Bhubaneswar?",
          a: "Yes. Pick a 4-hour / 40 km or 8-hour / 80 km package. The car and driver stay with you for all your stops, from the bank to the hospital to the market.",
        },
        {
          q: "Can I book a full-day cab rental in Bhubaneswar?",
          a: "Yes. Take the 12-hour / 120 km package for a full day of meetings, shopping or a family function. Your driver waits at each stop, and you pay one clear fare.",
        },
        {
          q: "Is the AC on for the whole ride?",
          a: "Yes. The AC is on from pickup to drop, and the driver switches it on before you get in.",
        },
      ]}
      whatsappHelpText="Have a question about early morning pickups, stops on the way or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmTitle="Ready to Book Your Local Cab Service in Bhubaneswar?"
      readyToConfirmSubtitle="Send us your pickup, drop, and time. We'll fix a clean yellow-board car for you and share your driver's details on WhatsApp right away."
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

