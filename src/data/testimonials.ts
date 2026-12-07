export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  tripType: string;
  rating: number;
  quote: string;
  date: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Subham Mohanty",
    role: "Family Pilgrimage",
    location: "Kolkata to Puri & Konark",
    tripType: "3-Day Puri & Konark Cab",
    rating: 5,
    quote: "Booked an Innova for my parents' Puri darshan and Konark trip. The driver reached the station on time, drove smoothly along Marine Drive, and waited patiently near the temple parking without rushing us.",
    date: "November 2026",
  },
  {
    id: "review-2",
    name: "Karthik Nair",
    role: "Work Travel",
    location: "Bhubaneswar Airport to Patia",
    tripType: "Late-Night Airport Pickup",
    rating: 5,
    quote: "My flight landed around 11:30 PM and I didn't want to risk app cancellations at night. The driver called before arrival and was waiting outside the terminal. Clean sedan, AC worked well, and the fare matched what was shared.",
    date: "October 2026",
  },
  {
    id: "review-3",
    name: "Priyanka Das",
    role: "Weekend Trip",
    location: "Bhubaneswar to Chilika",
    tripType: "Full-Day Satapada Tour",
    rating: 5,
    quote: "Booked a full-day cab to Satapada with family. Everything was clear upfront including toll and parking details. Our driver knew the road well and suggested a good clean spot for lunch on the way back.",
    date: "October 2026",
  },
  {
    id: "review-4",
    name: "Anirudh Behera",
    role: "Twin-City Commute",
    location: "Kataka to Bhubaneswar",
    tripType: "8-Hour Local Rental",
    rating: 5,
    quote: "Hired a sedan for back-to-back meetings between Kataka and Bhubaneswar. Having one dedicated car for the whole day saved a lot of waiting time, and coordination on WhatsApp was quick.",
    date: "September 2026",
  },
];
