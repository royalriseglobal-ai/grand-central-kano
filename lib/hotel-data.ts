export const HOTEL_INFO = {
  name: "Grand Central Hotel Kano",
  tagline: "Classic hospitality in the heart of Nassarawa, Kano.",
  address: "1 Bompai Road, Nassarawa, Kano State, Nigeria",
  airportNote: "~15 mins from Mallam Aminu Kano International Airport",
  phoneDisplay: "+234 810 635 0000",
  whatsappNumber: "2348106350000", // No '+' or spaces for wa.me links
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
};

export type RoomTier = {
  id: string;
  name: string;
  tagline: string;
  pricePerNight: number;
  capacity: string;
  bedType: string;
  highlights: string[];
};

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard",
    name: "Standard Room",
    tagline: "Comfortable stay for solo travelers and short business trips.",
    pricePerNight: 30000,
    capacity: "Up to 2 Guests",
    bedType: "Queen Bed",
    highlights: ["Free Wi-Fi", "Air Conditioning", "Work Desk", "24/7 Power"],
  },
  {
    id: "superior-deluxe",
    name: "Superior Deluxe",
    tagline: "Extra floor space with upgraded furnishings and city views.",
    pricePerNight: 35000,
    capacity: "Up to 2 Guests",
    bedType: "King Bed",
    highlights: ["Pool View Option", "Mini-Fridge", "Complimentary Breakfast", "Smart TV"],
  },
  {
    id: "executive-suite",
    name: "Executive & Heritage Suite",
    tagline: "Spacious lounge area designed for VIPs and extended stays.",
    pricePerNight: 45000,
    capacity: "Up to 3 Guests",
    bedType: "King Bed + Lounge",
    highlights: ["Separate Living Area", "Priority Room Service", "Bathtub & Shower", "Breakfast Included"],
  },
];

export const AMENITIES = [
  { title: "Outdoor Swimming Pool", description: "Relax and unwind with poolside refreshments." },
  { title: "Fitness Center", description: "Equipped gym space to keep up with your routine." },
  { title: "Banquet & Event Halls", description: "Flexible halls for corporate summits, weddings, and seminars." },
  { title: "24/7 Restaurant & Room Service", description: "Local Kano specialties and continental dishes." },
];
