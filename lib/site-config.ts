export const SITE_CONFIG = {
  businessName: "Royal Wings Tour and Travels",
  shortName: "Royal Wings",
  tagline: "Your Gateway to Global Opportunities",
  description:
    "Royal Wings Tour and Travels in Dwarka, Delhi provides international visa assistance, domestic and international flight ticketing, student visa guidance, and Dubai company formation assistance.",
  address: {
    line1: "Dwarka, Metro Pillar No. 815",
    city: "Delhi",
    postalContext: "New Delhi – 110078",
    country: "India",
    full: "Dwarka, Metro Pillar No. 815, Delhi, India",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Metro+Pillar+No.+815+Dwarka+New+Delhi+India",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Metro%20Pillar%20No.%20815%2C%20Dwarka%2C%20New%20Delhi%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  whatsapp: {
    rawNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919769767798",
    displayNumber: "+91 97697 67798",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://royal-wings-tour-andtravels.amascar.workers.dev",
  logo: {
    src: "/images/royal-wings-logo.jpg",
    alt: "Royal Wings Tour and Travels official emblem — Flight Ticketing and Passport Visa Assistance, Dwarka Metro Pillar No. 815",
  },
} as const;

/**
 * Normalizes the WhatsApp number and builds a `https://wa.me/...` enquiry URL
 * with a properly encoded prefilled message.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = SITE_CONFIG.whatsapp.rawNumber.replace(/\D/g, "");
  const formatted = digits.length === 10 ? `91${digits}` : digits;
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${formatted}?text=${encoded}`;
}

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Visas", href: "/#visas" },
  { label: "Flights", href: "/#flights" },
  { label: "Packages", href: "/#packages" },
  { label: "Dubai Setup", href: "/#dubai-business" },
  { label: "Student Visas", href: "/#student-visas" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
