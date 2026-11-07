import {
  Plane, Package, FileCheck, ShieldCheck, Car,
  Banknote, GraduationCap, Globe2, Landmark,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "VASISTH",
  subtitle: "Travel & Financial Services",
  tagline: "Explore The World With Us",
  phones: ["9703958882","8074378524"],
  email: "vasisthtravels@gmail.com",
  // Spec uses https://wa.me/8074378524. If WhatsApp does not open the chat,
  // change to "918074378524" (country code + number).
  whatsapp: "9703958882",
  addressLines: ["Street No. 1, Tejaswini Nagar,", "Attapur, Rangareddy District,", "Hyderabad, Telangana – 500048."],
  mapEmbed: "https://www.google.com/maps?q=Tejaswini+Nagar,+Attapur,+Hyderabad,+Telangana+500048&output=embed",
  // Replace "#" with real profile URLs when available.
  social: { facebook: "#", instagram: "#" },
};

export const waLink = (message?: string) =>
  `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export interface Service { title: string; description: string; icon: LucideIcon }

export const TRAVEL_SERVICES: Service[] = [
  { title: "Flight Tickets", description: "Domestic and international flight bookings at convenient fares and timings.", icon: Plane },
  { title: "Domestic & International Packages", description: "Holiday packages for families, couples and groups, tailored to your budget.", icon: Package },
  { title: "Passport & Visa Processing", description: "Guidance on documents, forms and appointments for passports and visas.", icon: FileCheck },
  { title: "Travel Insurance", description: "Cover for medical needs, delays and cancellations while you travel.", icon: ShieldCheck },
  { title: "Transport & Cab Services", description: "Airport transfers, local cabs and outstation transport arranged for you.", icon: Car },
];

export const FINANCIAL_SERVICES: Service[] = [
  { title: "Forex & Remittances", description: "Currency exchange and international money transfers made simple.", icon: Banknote },
  { title: "University Fee Payments", description: "Pay tuition and fees to universities abroad without the hassle.", icon: Landmark },
  { title: "Study Abroad Consulting", description: "Support with choosing courses, universities and applications overseas.", icon: GraduationCap },
  { title: "Loan Assistance", description: "Help understanding and applying for loans, including education loans.", icon: Globe2 },
];

export const NAV_LINKS = [
  { label: "Home", hash: "#home" },
  { label: "About Us", hash: "#about" },
  { label: "Services", hash: "#services" },
  { label: "Why Choose Us", hash: "#why-us" },
  { label: "Contact", hash: "#contact" },
];
