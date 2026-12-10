import React from "react";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata = {
  title: {
    absolute: "Airport Cab Service in Bhubaneswar | Cabjatra",
  },
  description:
    "Need an airport cab in Bhubaneswar? Choose CabJatra for dependable pickups, comfortable journeys, and convenient rides across the city.",
};

export default function AirportTransfersPage() {
  return (
    <ServiceDetailPage
      title="Airport Cab Service in Bhubaneswar"
      heroHeadline="Airport Cab Service in Bhubaneswar"
      heroSubtitle="Bhubaneswar airport pickup and drop with a driver who tracks your flight and waits at arrivals with your name on a board. Book once, and the fare stays the same even at midnight."
      subtitle="Bhubaneswar airport pickup and drop with a driver who tracks your flight and waits at arrivals with your name on a board. Book once, and the fare stays the same even at midnight."
      tagline="Flight tracking, name-board pickup, and the same fixed fare even at midnight"
      badge="BBI Airport Special · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner copy 3.webp"
      heroPills={[
        "Yellow-board commercial cars",
        "No surge charges",
        "AC for front and back seats",
        "Live flight tracking",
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
      fleetSubtitle="Our Bhubaneswar airport taxi service uses only yellow-board commercial cars with working AC, kept clean for every ride. Pick a car based on how many people and how many bags are coming with you."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "Soft seats, a smooth ride and a boot that takes 3 big suitcases. Right for solo travellers, couples and work trips.",
        seats: "4 seats",
        bags: "3 bags",
        acStat: "AC front & back",
        bullets: [
          "Extra legroom in the back seat, cleaned before every ride",
          "Boot space for 3 big suitcases",
          "No extra charge for late-night or early-morning flights",
        ],
        ctaText: "Book Prime Sedan",
      }}
      suvOverride={{
        ribbon: "Most booked for families",
        topTag: "Family Class",
        priceTag: "Fixed Fare",
        statusTag: "Car Confirmed",
        acTag: "Separate AC for Back Rows",
        models: "Toyota Innova Crysta, Maruti Ertiga",
        desc: "Captain seats, a comfortable ride and its own AC for the back rows. The easy pick when you land with family, elders or lots of luggage.",
        seats: "7 seats",
        bags: "4 to 5 bags",
        acStat: "Rear AC",
        bullets: [
          "Captain seats with armrests",
          "Easy to get in and out of for elders",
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
        desc: "A high roof, push-back seats and wide windows. Made for wedding guests, pilgrim groups and office teams arriving together.",
        seats: "12 to 17 seats",
        bags: "10+ bags",
        acStat: "Roof AC",
        bullets: [
          "Push-back seats with reading lights",
          "Big luggage space at the back for group bags",
          "Experienced driver for group pickups",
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
          desc: "Your driver and car are fixed before your flight lands.",
        },
        {
          title: "AC on every trip",
          desc: "Cool from the terminal to your door.",
        },
        {
          title: "Pay per kilometre",
          desc: "One clear per-km rate. No surge on top.",
        },
      ]}
      overview="Bhubaneswar airport pickup and drop with a driver who tracks your flight and waits at arrivals with your name on a board. Book once, and the fare stays the same even at midnight."
      routesBadge="Popular Routes"
      routesSectionTitle="Popular BBI Airport Transfers and Approximate Fares"
      routesSectionSubtitle="Need a taxi from Bhubaneswar airport to your hotel, home or office? Here are rough fares for the routes people book most. There's no surge pricing, so a midnight landing costs the same as a noon one."
      routeFares={[
        {
          route: "BBI Airport ⇄ Patia / Infocity / KIIT",
          distance: "16 km",
          approxDuration: "35 - 45 min",
          sedanEstimate: "₹599 - ₹699",
          suvEstimate: "₹950 - ₹1,150",
        },
        {
          route: "BBI Airport ⇄ Master Canteen / Station",
          distance: "5 km",
          approxDuration: "15 min",
          sedanEstimate: "₹399 - ₹499",
          suvEstimate: "₹699 - ₹799",
        },
        {
          route: "BBI Airport ⇄ Puri Golden Beach / Temple",
          distance: "62 km",
          approxDuration: "1 hr 20 min",
          sedanEstimate: "₹1,499 - ₹1,650",
          suvEstimate: "₹2,200 - ₹2,500",
        },
        {
          route: "BBI Airport ⇄ Kataka Badambadi / CDA",
          distance: "32 km",
          approxDuration: "50 min",
          sedanEstimate: "₹950 - ₹1,100",
          suvEstimate: "₹1,500 - ₹1,750",
        },
      ]}
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why Travellers Pick Our Airport Cab Service in Bhubaneswar"
      whyChooseSubtitle="After a long flight, the last thing you want is a cancelled cab or a fare that doubled while you were in the air. With Cabjatra, your car is booked, your driver is verified and the fare is fixed."
      whyUsPoints={[
        {
          title: "We Track Your Flight",
          desc: "We follow your flight number live. If your flight is late or rescheduled, your driver's arrival time changes with it, and you pay no waiting penalty.",
          image: "/images/Flight Delay Tracking.webp",
          tag: "Pickup time adjusts to your flight",
          badge: "Pickup time adjusts to your flight",
        },
        {
          title: "No Surge at Odd Hours",
          desc: "Landing at 11:30 PM or leaving for a 4 AM flight? Your fare stays the same as at any other time, with no last-minute price jump.",
          image: "/images/Zero Surge at Odd Hours.webp",
          tag: "No surge, any hour",
          badge: "No surge, any hour",
        },
        {
          title: "Help with Your Bags",
          desc: "Your driver meets you outside the arrival gate with your name on a board and helps load and unload your heavy suitcases.",
          image: "/images/Doorstep Luggage Assistance.webp",
          tag: "Name-board pickup",
          badge: "Name-board pickup",
        },
      ]}
      cabjatraBadge="Odisha Commercial Fleet · Our Recommended Standard"
      cabjatraTitle="Cabjatra Cab Service"
      cabjatraSubtitle="A real booking desk handles every airport trip, 24 hours a day."
      cabjatraCtaText="Book a Confirmed Cab"
      cabjatraPoints={[
        {
          factor: "Driver cancellation",
          text: "0%, because the driver is fixed before you land",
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
      genericSubtitle="Many app drivers are good. But late-night cancellations and surge fares at the airport are common."
      genericPoints={[
        {
          factor: "Driver cancellation",
          text: "Common at peak hours and late at night",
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
          text: "You may wait at the terminal while the app looks for a driver",
        },
        {
          factor: "Help",
          text: "Mostly chatbots, hard to reach a person",
        },
      ]}
      genericFooterNote="At busy times, more rides get cancelled and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Airport cab booking in Bhubaneswar with Cabjatra takes three short steps."
      customSteps={[
        {
          num: "001",
          title: "Choose Your Route and Car",
          desc: "Enter your pickup address or flight details, where you're going, the date, and the car you want: sedan, SUV or Tempo Traveller.",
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
          desc: "For drops, your driver reaches 15 minutes early with the AC on. For pickups, your driver waits at arrivals. Pay by UPI or cash at drop-off.",
          badge: "On-time pickup, every time",
        },
      ]}
      charterClarityTitle="What Your Fare Covers"
      charterClaritySubtitle="No surprise costs and no bargaining with the driver at the terminal. You'll know what's covered before you fly."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your quote."
      inclusions={[
        "A commercial AC car booked only for you",
        "45 minutes of free waiting after your flight lands",
        "Airport parking charge, already in your quote",
        "Driver coordination on WhatsApp 30 minutes before pickup",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only for what's extra, with a receipt for each charge."
      exclusions={[
        "Waiting at the arrival terminal beyond 45 minutes",
        "Extra stops you didn't add in your trip notes",
        "GST (5%), shown clearly at payment",
      ]}
      exclusionsFooter="Pay by UPI or cash at drop-off"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Business travellers, families and tourists share how their airport rides went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers · Google Reviews verified"
      bookingCategoryKey="airport"
      faqSectionTitle="Questions About Our Airport Cab Service in Bhubaneswar"
      serviceFaq={[
        {
          q: "What if my flight lands earlier or later than planned?",
          a: "Your driver will still be there. We track your flight number live and move the pickup time to match. If you're delayed, you don't pay extra, and you get 45 minutes of free waiting after landing.",
        },
        {
          q: "Where does the driver meet me at BBI Airport?",
          a: "Your driver waits just outside the arrival gate with your name on a board. You'll get the driver's name and number on WhatsApp 30 minutes before pickup, so you can call if you can't find them.",
        },
        {
          q: "How early should I book a cab to the airport?",
          a: "Book at least 2 to 4 hours ahead, and the evening before for early morning flights. Your driver reaches 15 minutes early, so you have time to spare at check-in.",
        },
        {
          q: "Do you have cabs for late-night and early-morning flights?",
          a: "Yes, our booking desk works 24 hours. The fare stays the same at 2 AM as at 2 PM, with no night surge.",
        },
        {
          q: "Can I go straight from the airport to Puri or Cuttack?",
          a: "Yes. Book a direct drop to Puri, Konark, Cuttack or anywhere else in Odisha. You'll see the fare before you confirm.",
        },
      ]}
      whatsappHelpText="Have a question about your flight timing, stops on the way or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmTitle="Ready to Book Your Airport Cab Service in Bhubaneswar?"
      readyToConfirmSubtitle="Send us your flight details and pickup time. We'll fix a clean yellow-board car for you and share your driver's details on WhatsApp right away."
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

