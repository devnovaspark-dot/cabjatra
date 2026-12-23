export const ADMIN_AUTH_KEY = "cabjatra_admin_auth";

export type BookingStatus =
  | "booked"
  | "driver_assigned"
  | "in_progress"
  | "completed"
  | "cancelled";

export type TripCategory =
  | "Airport (BBI)"
  | "Outstation"
  | "Local City"
  | "Hourly Rental";

export interface TimelineEvent {
  id: string;
  label: string;
  time: string;
  actor: string;
}

export interface MockBooking {
  id: string;
  customerName: string;
  phone: string;
  tripType: TripCategory;
  pickup: string;
  drop: string;
  scheduleDate: string;
  scheduleTime: string;
  vehicle: "Prime Sedan" | "Innova Crysta / SUV" | "Tempo Traveller / Urbania";
  fareEstimate: string;
  status: BookingStatus;
  source: "CabJatra Assistant" | "Website Form" | "WhatsApp Desk";
  flightNo?: string;
  notes?: string;
  driver?: {
    name: string;
    phone: string;
    cabNumber: string;
  };
  createdAt: string;
  timeline: TimelineEvent[];
}

export interface MockSupportTicket {
  id: string;
  customerName: string;
  phone: string;
  topic: string;
  summary: string;
  channel: "Support" | "Callback Request";
  status: "open" | "in_chat" | "resolved";
  createdAt: string;
}

export const STATUS_META: Record<
  BookingStatus,
  {
    label: string;
    shortLabel: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    dotColor: string;
    nextStatus?: BookingStatus;
    nextActionLabel?: string;
  }
> = {
  booked: {
    label: "Booked",
    shortLabel: "Booked",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    badgeBorder: "border-amber-200",
    dotColor: "bg-amber-500",
    nextStatus: "driver_assigned",
    nextActionLabel: "Assign Driver",
  },
  driver_assigned: {
    label: "Driver Assigned",
    shortLabel: "Assigned",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-800",
    badgeBorder: "border-blue-200",
    dotColor: "bg-blue-500",
    nextStatus: "in_progress",
    nextActionLabel: "Start Trip",
  },
  in_progress: {
    label: "In Progress",
    shortLabel: "In Progress",
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-800",
    badgeBorder: "border-indigo-200",
    dotColor: "bg-indigo-600",
    nextStatus: "completed",
    nextActionLabel: "Mark Completed",
  },
  completed: {
    label: "Completed",
    shortLabel: "Completed",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    badgeBorder: "border-emerald-200",
    dotColor: "bg-emerald-500",
  },
  cancelled: {
    label: "Cancelled",
    shortLabel: "Cancelled",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
    badgeBorder: "border-rose-200",
    dotColor: "bg-rose-500",
  },
};

export const SAMPLE_DRIVERS = [
  { name: "Rajesh Mohanty", phone: "+91 94370 11223", cabNumber: "OD-02-CJ-4821" },
  { name: "Subham Patnaik", phone: "+91 98610 44556", cabNumber: "OD-02-CJ-7390" },
  { name: "Bikash Sahoo", phone: "+91 99371 88210", cabNumber: "OD-13-CJ-2104" },
  { name: "Manoj Swain", phone: "+91 94382 65019", cabNumber: "OD-05-CJ-9045" },
];

export const INITIAL_BOOKINGS: MockBooking[] = [
  {
    id: "CJ-1048",
    customerName: "Ananya Mishra",
    phone: "+91 94372 88410",
    tripType: "Airport (BBI)",
    pickup: "BBI Airport Terminal 1",
    drop: "Puri Swargadwar Hotel",
    scheduleDate: "Today",
    scheduleTime: "02:30 PM",
    vehicle: "Innova Crysta / SUV",
    fareEstimate: "₹2,350",
    status: "booked",
    source: "CabJatra Assistant",
    flightNo: "6E-6421",
    notes: "Travelling with elderly parents + 4 suitcases",
    createdAt: "2 mins ago",
    timeline: [
      {
        id: "t1",
        label: "Booking submitted via CabJatra Assistant",
        time: "11:06 AM",
        actor: "System",
      },
    ],
  },
  {
    id: "CJ-1047",
    customerName: "Siddharth Panda",
    phone: "+91 98612 30941",
    tripType: "Local City",
    pickup: "Infocity Patia Gate 2",
    drop: "Master Canteen Railway Station",
    scheduleDate: "Today",
    scheduleTime: "12:15 PM",
    vehicle: "Prime Sedan",
    fareEstimate: "₹499",
    status: "driver_assigned",
    source: "Website Form",
    driver: {
      name: "Rajesh Mohanty",
      phone: "+91 94370 11223",
      cabNumber: "OD-02-CJ-4821",
    },
    createdAt: "18 mins ago",
    timeline: [
      {
        id: "t1",
        label: "Booking received",
        time: "10:48 AM",
        actor: "System",
      },
      {
        id: "t2",
        label: "Driver Rajesh Mohanty (OD-02-CJ-4821) assigned",
        time: "10:52 AM",
        actor: "Dispatch Lead",
      },
    ],
  },
  {
    id: "CJ-1046",
    customerName: "Debasis Mohapatra",
    phone: "+91 99370 55129",
    tripType: "Outstation",
    pickup: "Saheed Nagar, Bhubaneswar",
    drop: "Konark Sun Temple & Puri",
    scheduleDate: "Today",
    scheduleTime: "08:30 AM",
    vehicle: "Innova Crysta / SUV",
    fareEstimate: "₹2,950",
    status: "in_progress",
    source: "CabJatra Assistant",
    driver: {
      name: "Subham Patnaik",
      phone: "+91 98610 44556",
      cabNumber: "OD-02-CJ-7390",
    },
    notes: "Halting at Chandrabhaga Beach before Puri drop",
    createdAt: "3 hrs ago",
    timeline: [
      {
        id: "t1",
        label: "Booking received",
        time: "07:40 AM",
        actor: "System",
      },
      {
        id: "t2",
        label: "Driver Subham Patnaik assigned",
        time: "07:55 AM",
        actor: "Dispatch Lead",
      },
      {
        id: "t3",
        label: "Trip marked In Progress (Passenger onboard)",
        time: "08:32 AM",
        actor: "Dispatch Lead",
      },
    ],
  },
  {
    id: "CJ-1045",
    customerName: "Priyanka Rout",
    phone: "+91 70081 92403",
    tripType: "Hourly Rental",
    pickup: "Jaydev Vihar, Bhubaneswar",
    drop: "8 Hrs / 80 Km City Package",
    scheduleDate: "Today",
    scheduleTime: "09:00 AM",
    vehicle: "Prime Sedan",
    fareEstimate: "₹1,899",
    status: "in_progress",
    source: "WhatsApp Desk",
    driver: {
      name: "Bikash Sahoo",
      phone: "+91 99371 88210",
      cabNumber: "OD-13-CJ-2104",
    },
    createdAt: "2 hrs ago",
    timeline: [
      {
        id: "t1",
        label: "Hourly 8h/80km booking confirmed",
        time: "08:15 AM",
        actor: "Dispatch Lead",
      },
      {
        id: "t2",
        label: "Trip started on time",
        time: "09:00 AM",
        actor: "Dispatch Lead",
      },
    ],
  },
  {
    id: "CJ-1044",
    customerName: "Rakesh Agarwalla",
    phone: "+91 94375 61209",
    tripType: "Airport (BBI)",
    pickup: "CDA Sector 6, Kataka",
    drop: "BBI Airport Terminal 1",
    scheduleDate: "Today",
    scheduleTime: "06:15 AM",
    vehicle: "Prime Sedan",
    fareEstimate: "₹999",
    status: "completed",
    source: "Website Form",
    driver: {
      name: "Manoj Swain",
      phone: "+91 94382 65019",
      cabNumber: "OD-05-CJ-9045",
    },
    createdAt: "5 hrs ago",
    timeline: [
      {
        id: "t1",
        label: "Booking confirmed",
        time: "Yesterday, 09:30 PM",
        actor: "System",
      },
      {
        id: "t2",
        label: "Driver Manoj Swain assigned",
        time: "05:30 AM",
        actor: "Dispatch Lead",
      },
      {
        id: "t3",
        label: "Trip completed & UPI settled",
        time: "07:08 AM",
        actor: "Dispatch Lead",
      },
    ],
  },
  {
    id: "CJ-1043",
    customerName: "Niharika Senapati",
    phone: "+91 82491 77032",
    tripType: "Outstation",
    pickup: "Khandagiri, Bhubaneswar",
    drop: "Chilika Satapada",
    scheduleDate: "Yesterday",
    scheduleTime: "07:30 AM",
    vehicle: "Tempo Traveller / Urbania",
    fareEstimate: "₹5,400",
    status: "cancelled",
    source: "CabJatra Assistant",
    notes: "Customer rescheduled trip to next weekend",
    createdAt: "1 day ago",
    timeline: [
      {
        id: "t1",
        label: "Booking received",
        time: "2 days ago",
        actor: "System",
      },
      {
        id: "t2",
        label: "Cancelled on customer request (Reschedule)",
        time: "Yesterday, 06:10 AM",
        actor: "Dispatch Lead",
      },
    ],
  },
];

export const INCOMING_BOOKING_POOL: Omit<MockBooking, "id" | "createdAt" | "timeline">[] = [
  {
    customerName: "Pratikshya Nayak",
    phone: "+91 94381 20491",
    tripType: "Airport (BBI)",
    pickup: "BBI Airport Terminal 1",
    drop: "Infocity Patia, Bhubaneswar",
    scheduleDate: "Today",
    scheduleTime: "04:45 PM",
    vehicle: "Prime Sedan",
    fareEstimate: "₹649",
    status: "booked",
    source: "CabJatra Assistant",
    flightNo: "AI-773",
    notes: "Requested name-board pickup at arrival gate",
  },
  {
    customerName: "Soumya Ranjan Das",
    phone: "+91 79784 33108",
    tripType: "Outstation",
    pickup: "Badambadi, Kataka",
    drop: "Puri Jagannath Temple",
    scheduleDate: "Tomorrow",
    scheduleTime: "06:00 AM",
    vehicle: "Innova Crysta / SUV",
    fareEstimate: "₹2,450",
    status: "booked",
    source: "CabJatra Assistant",
    notes: "Same-day return after darshan",
  },
];

export const INITIAL_SUPPORT_TICKETS: MockSupportTicket[] = [
  {
    id: "SUP-309",
    customerName: "Arjun Behera",
    phone: "+91 94379 10284",
    topic: "Flight Delay Waiting Policy",
    summary:
      "IndiGo 6E-214 delayed by 50 mins at BBI. Asked if driver will wait without extra surge.",
    channel: "Support",
    status: "open",
    createdAt: "4 mins ago",
  },
  {
    id: "SUP-308",
    customerName: "Meera Tripathy",
    phone: "+91 98615 77420",
    topic: "Modify Pickup Time (CJ-1047)",
    summary:
      "Requested shifting Patia pickup by 30 minutes earlier and adding 1 extra suitcase.",
    channel: "Callback Request",
    status: "in_chat",
    createdAt: "21 mins ago",
  },
  {
    id: "SUP-307",
    customerName: "Kiran Kumar Jena",
    phone: "+91 70084 51902",
    topic: "GST Invoice for Corporate Ride",
    summary:
      "Needs GST bill copy for yesterday's Bhubaneswar to Sambalpur Innova trip.",
    channel: "Support",
    status: "resolved",
    createdAt: "2 hrs ago",
  },
];
