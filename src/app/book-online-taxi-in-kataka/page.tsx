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
      heroHeadline="Book Online Taxi in Cuttack (Kataka)"
      heroSubtitle="Rides to the High Court, trips to SCB Medical, and quick runs to Bhubaneswar on NH-16. Online cab booking in Cuttack takes two minutes, and your car and driver are fixed before you step out."
      subtitle="Rides to the High Court, trips to SCB Medical, and quick runs to Bhubaneswar on NH-16. Online cab booking in Cuttack takes two minutes, and your car and driver are fixed before you step out."
      tagline="Online cab booking in Cuttack takes two minutes, and your car and driver are fixed before you step out"
      badge="Cuttack (Kataka), the Silver City · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner (1).webp"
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
      fleetTitle="Choose the Right Taxi Service in Cuttack"
      fleetSubtitle="As a cab booking service in Cuttack, we only send yellow-board commercial taxis with working AC, kept clean for every trip. Pick the size that suits your family and luggage."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "Soft seats, a smooth ride and a good-sized boot. Right for court visits, hospital trips and BBI airport drops.",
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
        desc: "Captain seats, a comfortable ride and its own AC for the back rows. A good pick when elderly parents are travelling, or the whole family is going to Puri.",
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
        desc: "A high roof so you can stand inside, push-back seats and wide windows. Made for long family tours, pilgrim groups and wedding parties.",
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
      overview="Rides to the High Court, trips to SCB Medical, and quick runs to Bhubaneswar on NH-16. Online cab booking in Cuttack takes two minutes, and your car and driver are fixed before you step out."
      routesBadge="Popular Routes"
      routesSectionTitle="Popular Routes and Approximate Fares"
      routesSectionSubtitle="Rough fares for the trips people book most from Kataka. Our taxi service in Cuttack has no surge pricing, so the fare you see is close to what you'll pay. Book ahead and get your confirmation straight away."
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
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why People Book Online Taxi in Cuttack with Cabjatra"
      whyChooseSubtitle="App cabs often cancel at the last minute or raise the fare when it's busy. With Cabjatra, your car is fixed in advance, your driver is verified and the AC is always on."
      whyUsPoints={[
        {
          title: "Cuttack to Bhubaneswar on NH-16",
          desc: "About 40 minutes, door to door, between Cuttack (CDA, Badambadi) and Bhubaneswar (Patia, Master Canteen, BBI Airport). Your driver takes the NH-16 straight through.",
          image: "/images/nh16.webp",
          tag: "40-min twin-city ride",
          badge: "40-min twin-city ride",
        },
        {
          title: "On Time for Court and Hospital",
          desc: "Morning court hearings and OPD slots can't wait. Our drivers know Cuttack's ring road and bypass routes, so you reach on time even when the old city is jammed.",
          image: "/images/highcourt.webp",
          tag: "On-time arrival",
          badge: "On-time arrival",
        },
        {
          title: "No Cancellation, Promised",
          desc: "App drivers often cancel. Every Cabjatra booking is confirmed by our team, and a car and driver are assigned to you well before pickup.",
          image: "/images/no canvellation.webp",
          tag: "0% cancellation",
          badge: "0% cancellation",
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
      genericSubtitle="Many app drivers are good. But cancellations and sudden price jumps are common."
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
      genericFooterNote="At busy times, more rides get cancelled and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Online cab booking in Cuttack with Cabjatra takes three short steps, and we make sure your pickup is on time."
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
          desc: "Our booking desk confirms your trip right away and assigns a commercial car to you. You get a confirmation message on WhatsApp.",
          badge: "Driver assigned 2 hours before pickup",
        },
        {
          num: "003",
          title: "Ride in a Cool AC Car",
          desc: "Your verified driver reaches 15 minutes early with the AC running. Pay by UPI or cash when you're dropped off.",
          badge: "On-time pickup at your door",
        },
      ]}
      charterClarityTitle="What Your Fare Covers"
      charterClaritySubtitle="No billing surprises and no bargaining with the driver. You'll know what's covered before the trip starts."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your quote."
      inclusions={[
        "AC commercial sedan (Dzire, Etios) or SUV (Innova, Ertiga)",
        "An experienced city and highway driver who speaks Odia, Hindi and English",
        "Doorstep pickup anywhere in Cuttack, including CDA, Cantonment, Badambadi and Chauliaganj",
        "Help with luggage, and our booking desk keeping an eye on your trip 24/7",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only what's actually spent, with a receipt for each charge."
      exclusions={[
        "Toll plaza charges on NH-16 (actual amount, only if your route has one)",
        "Parking at court premises or hospitals",
        "Extra waiting time beyond your hourly package",
      ]}
      exclusionsFooter="Pay by UPI or cash at drop-off"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Office-goers, pilgrim families and tourists share how their trips went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers"
      bookingCategoryKey="kataka"
      faqSectionTitle="Questions About Cab Booking in Cuttack"
      serviceFaq={[
        {
          q: "Can I book a taxi from Cuttack straight to Bhubaneswar Airport (BBI)?",
          a: "Yes. We do direct drops from anywhere in Cuttack to BBI, about 35 km and 50 minutes. Sedan fares start around ₹950. For early flights, book the evening before so your car is fixed.",
        },
        {
          q: "How do booking confirmation and payment work?",
          a: "Once you book, our desk confirms your trip and sends the details on WhatsApp. Your driver is assigned 2 hours before pickup. You pay a small advance after confirmation, and the rest by UPI or cash at drop-off.",
        },
        {
          q: "Can I hire a cab in Cuttack that waits during a High Court hearing?",
          a: "Yes. Take an hourly package, like 4 hours and 40 km, and the car waits for you outside the court. If the hearing runs late, extra waiting time is charged as per the hourly rate.",
        },
        {
          q: "Can I take a taxi from Cuttack to Puri for darshan?",
          a: "Yes. You can go one-way or come back the same day. The trip takes about 2 hours on NH-316, and our drivers know the parking spots near the temple.",
        },
        {
          q: "Do you have cabs late at night or early in the morning?",
          a: "Yes, our booking desk works 24 hours. Call or WhatsApp us for a late-night station pickup or a 4 AM airport drop.",
        },
      ]}
      whatsappHelpText="Have a question about early morning pickups, stops on the way or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmTitle="Ready to Book Online Taxi in Cuttack?"
      readyToConfirmSubtitle="Send us your route and travel date. Our team will fix a clean yellow-board car for you and share your driver's details on WhatsApp straight away."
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
