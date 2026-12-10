import React from "react";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

export const metadata = {
  title: {
    absolute: "Hourly Cab Rental in Bhubaneswar | Cabjatra",
  },
  description:
    "Explore Bhubaneswar at your own pace with Cabjatra’s hourly cab rentals. Book a convenient ride for local travel, appointments, shopping, and more.",
};

export default function HourlyRentalsPage() {
  return (
    <ServiceDetailPage
      title="Hourly Cab Rental in Bhubaneswar"
      heroHeadline="Hourly Cab Rental in Bhubaneswar"
      heroSubtitle="A car and driver that stay with you for meetings, errands or a temple tour. Hourly car rental in Bhubaneswar means one booking for the whole day, with no new cab to find between stops."
      subtitle="A car and driver that stay with you for meetings, errands or a temple tour. Hourly car rental in Bhubaneswar means one booking for the whole day, with no new cab to find between stops."
      tagline="One booking for the whole day, with no new cab to find between stops"
      badge="Flexible Packages · 4.9/5 rating · 12,400+ rides"
      heroImage="/images/banner copy 5.webp"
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
      fleetSubtitle="Every chauffeur-driven car rental in Bhubaneswar with us comes in a yellow-board commercial car with working AC, kept clean for the whole booking. Pick the size that suits your group."
      sedanOverride={{
        topTag: "Executive Sedan",
        priceTag: "Fixed Fare",
        statusTag: "Ready for Quick Booking",
        acTag: "AC Front and Back",
        models: "Maruti Swift Dzire, Toyota Etios",
        desc: "Soft seats, a smooth ride and a good-sized boot. Right for a day of office meetings, bank visits, or shopping.",
        seats: "4 seats",
        bags: "3 bags",
        acStat: "AC front & back",
        bullets: [
          "Extra legroom in the back seat, cleaned before every booking",
          "Boot space for 3 big suitcases",
          "No extra charge at peak hours",
        ],
        ctaText: "Book Prime Sedan",
      }}
      suvOverride={{
        ribbon: "Most booked for family outings and temple tours",
        topTag: "Family Class",
        priceTag: "Fixed Fare",
        statusTag: "Car Confirmed",
        acTag: "Separate AC for Back Rows",
        models: "Toyota Innova Crysta, Maruti Ertiga",
        desc: "Captain seats, a comfortable ride, and its own AC for the back rows. The easy choice for a family day out or a temple tour with elders.",
        seats: "7 seats",
        bags: "4 to 5 bags",
        acStat: "Rear AC",
        bullets: [
          "Captain seats with armrests",
          "Easy to get in and out of for elders",
          "Room for shopping bags and Mahaprasad boxes",
        ],
        ctaText: "Book Innova Crysta",
      }}
      tempoOverride={{
        topTag: "Group Travel",
        priceTag: "Custom Quote",
        statusTag: "For Weddings and Events",
        acTag: "Full Cabin AC",
        models: "Force Urbania, 12 to 17 seats",
        desc: "A high roof, push-back seats and wide windows. Good for wedding guests, office teams, and family functions that need one vehicle for the day.",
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
          desc: "Your driver and car are fixed before the booking starts.",
        },
        {
          title: "AC on every trip",
          desc: "Cool for every stop, all day.",
        },
        {
          title: "Pay per package",
          desc: "One clear package price. No surge on top.",
        },
      ]}
      overview="A car and driver that stay with you for meetings, errands or a temple tour. Hourly car rental in Bhubaneswar means one booking for the whole day, with no new cab to find between stops."
      routesBadge="Popular Packages"
      routesSectionTitle="Rental Packages and Fixed Fares"
      routesSectionSubtitle="Pick a package based on how long you need the car. For a full-day cab rental in Bhubaneswar, the 12-hour package gives you the most time. Every price below is fixed, and you get confirmation straight away."
      routeFares={[
        {
          route: "Short Errands Package (4 Hrs / 40 Km)",
          distance: "Up to 40 km",
          approxDuration: "4 Hours duration",
          sedanEstimate: "₹1,199",
          suvEstimate: "₹1,799",
        },
        {
          route: "Standard Day Package (8 Hrs / 80 Km)",
          distance: "Up to 80 km",
          approxDuration: "8 Hours duration (Recommended)",
          sedanEstimate: "₹1,899",
          suvEstimate: "₹2,699",
        },
        {
          route: "Full Day Extended (12 Hrs / 120 Km)",
          distance: "Up to 120 km",
          approxDuration: "12 Hours duration",
          sedanEstimate: "₹2,599",
          suvEstimate: "₹3,599",
        },
      ]}
      whyChooseBadge="Why Cabjatra"
      whyChooseTitle="Why People Choose Our Hourly Cab Rental in Bhubaneswar"
      whyChooseSubtitle="Booking a new app cab for every stop wastes time and money, and some of those rides get cancelled. With Cabjatra, one car and one verified driver stay with you for the whole booking."
      whyUsPoints={[
        {
          title: "No Booking a New Cab Each Time",
          desc: "No more standing in the heat looking for a ride between stops. Your car and driver wait at each place until you're ready to go.",
          image: "/images/Zero Repeated Re-Bookings.webp",
          tag: "Driver waits at every stop",
          badge: "Driver waits at every stop",
        },
        {
          title: "Stop as Many Times as You Like",
          desc: "Make as many stops as your day needs. Your bags stay safe in the car while you shop or sit through a meeting.",
          image: "/images/Multi-Stop Convenience.webp",
          tag: "Unlimited stops in your package",
          badge: "Unlimited stops in your package",
        },
        {
          title: "Packages That Save Money",
          desc: "Pick 4 hours / 40 km, 8 hours / 80 km or 12 hours / 120 km. Extra-hour and extra-km rates are shared upfront, so you know the cost if your day runs long.",
          image: "/images/Economical Packaged Pricing.webp",
          tag: "Fixed package prices",
          badge: "Fixed package prices",
        },
      ]}
      cabjatraBadge="Odisha Commercial Fleet · Our Recommended Standard"
      cabjatraTitle="Cabjatra Cab Service"
      cabjatraSubtitle="A real booking desk handles every booking, 24 hours a day."
      cabjatraCtaText="Book a Confirmed Cab"
      cabjatraPoints={[
        {
          factor: "Driver cancellation",
          text: "0%, because the driver is fixed before your booking",
        },
        {
          factor: "Peak and late-night fares",
          text: "No surge, same package price at any hour",
        },
        {
          factor: "Type of car",
          text: "100% yellow-board commercial cars",
        },
        {
          factor: "AC",
          text: "AC on for the whole booking",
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
      genericSubtitle="Many app drivers are good. But when you book ride after ride, cancellations and price jumps add up."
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
          text: "You wait for a new driver at every stop",
        },
        {
          factor: "Help",
          text: "Mostly chatbots, hard to reach a person",
        },
      ]}
      genericFooterNote="At busy times, more rides get cancelled, and you can't be sure what car will turn up."
      howItWorksBadge="Easy Booking"
      howItWorksTitle="How It Works"
      howItWorksSubtitle="Local cab rental in Bhubaneswar with Cabjatra takes three short steps."
      customSteps={[
        {
          num: "001",
          title: "Choose Your Package and Car",
          desc: "Enter your pickup address, the date and start time, your package, and the car you want: sedan, SUV, or Tempo Traveller.",
          badge: "Booking details sent on WhatsApp",
        },
        {
          num: "002",
          title: "Get Instant Confirmation",
          desc: "Our booking desk confirms your rental and assigns a commercial car to you. Your booking voucher comes on WhatsApp.",
          badge: "Driver assigned 2 hours before pickup",
        },
        {
          num: "003",
          title: "Ride in a Cool AC Car",
          desc: "Your driver arrives 15 minutes early with the AC on and stays with you until your package ends. Pay by UPI or cash at the end.",
          badge: "On-time pickup at your door",
        },
      ]}
      charterClarityTitle="What Your Fare Covers"
      charterClaritySubtitle="No surprise costs and no bargaining with the driver. You'll know what's covered before the day starts."
      inclusionsBadge="Fully Covered"
      inclusionsTitle="Included in Your Fare"
      inclusionsSubtitle="Nothing gets added on top of your package price."
      inclusions={[
        "Car and driver ready for you for your whole time slot",
        "AC on at every stop and in between",
        "Help with luggage and finding parking in the city",
        "Option to add more hours, at a clear per-hour rate",
      ]}
      inclusionsFooter="Clear per-km charges · Clean AC cabin"
      exclusionsBadge="Pay As You Use"
      exclusionsTitle="Paid Separately, As Per Receipt"
      exclusionsSubtitle="You pay only for what's extra, with a receipt for each charge."
      exclusions={[
        "Extra km or extra hours beyond your package (rate shared before the car leaves)",
        "Waiting beyond your booked slot, at ₹150 an hour",
        "Municipal parking and mall parking fees",
      ]}
      exclusionsFooter="Pay by UPI or cash at drop-off"
      reviewsBadge="Rider Reviews"
      reviewsSubtitle="Business travellers, families and visitors share how their day with a Cabjatra car went."
      reviewsBottomSummary="4.9★ rating for pre-booked cabs and tours"
      reviewsBottomSubtext="Yellow-board cars · No surge fares · Verified drivers"
      bookingCategoryKey="hourly"
      faqSectionTitle="Questions About Our Hourly Cab Rental in Bhubaneswar"
      serviceFaq={[
        {
          q: "What happens if my meetings run longer than 8 hours?",
          a: "Your driver stays with you. Extra time is charged at a clear per-hour rate, and extra km at a per-km rate, both shared with you before the car leaves. You can also move up to the 12-hour package if you think the day will run long.",
        },
        {
          q: "Can I use an hourly package to travel between Bhubaneswar and Cuttack?",
          a: "Yes. The 8-hour / 80 km package covers a return trip to Cuttack with time for meetings or visits there. If you go past 80 km, the extra distance is charged per km.",
        },
        {
          q: "Can I book a car for a temple tour in Bhubaneswar?",
          a: "Yes. A 4-hour or 8-hour package works well for Lingaraj, Mukteswar, Rajarani and Dhauli. Your driver waits outside each temple while you visit.",
        },
        {
          q: "How do I book and pay?",
          a: "Book on the website or on WhatsApp. We confirm your car and driver straight away. You pay a small advance after confirmation, and the rest by UPI or cash at the end of the package.",
        },
      ]}
      whatsappHelpText="Have a question about early morning starts, your stops or luggage space?"
      whatsappButtonText="Chat on WhatsApp"
      readyToConfirmBadge="Booking Desk Open 24/7"
      readyToConfirmTitle="Ready to Book Your Hourly Cab Rental in Bhubaneswar?"
      readyToConfirmSubtitle="Tell us your start time, your package, and where you're going. We'll fix a clean yellow-board car for you and share your driver's details on WhatsApp right away."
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

