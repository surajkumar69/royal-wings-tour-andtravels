import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09172E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default:
      "Royal Wings Tour and Travels | International Visas, Flights & Dubai Business Setup – Dwarka, Delhi",
    template: "%s | Royal Wings Tour and Travels",
  },
  description:
    "Royal Wings Tour and Travels in Dwarka, Metro Pillar No. 815, Delhi offers Saudi Arabia Hajj & Umrah visa packages, Dubai visas, Oman (Muscat), Schengen, USA, UK, Canada, Australia visas, domestic & international flight ticketing, Thailand & domestic tour packages (Kashmir, Manali, Goa), student visas, and Dubai company setup.",
  keywords: [
    "Royal Wings Tour and Travels",
    "Hajj and Umrah visa package Saudi Arabia Delhi",
    "Dubai visa assistance Delhi",
    "Visa Consultancy Dwarka Delhi",
    "Dwarka Metro Pillar 815 travel agency",
    "Thailand tour package Delhi",
    "Kashmir Manali Goa domestic tour packages",
    "Oman Muscat visa consultant",
    "Schengen visa documentation Delhi",
    "USA UK Canada Australia visa guidance",
    "Student visa consultancy Dwarka",
    "Dubai company formation setup India",
    "Domestic and international flight ticketing",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_CONFIG.businessName,
    title: "Royal Wings Tour and Travels | Your Gateway to Global Opportunities",
    description:
      "Your Trusted Partner for International Visas, Flight Bookings, Student Visas, and Dubai Business Setup. Located at Dwarka, Metro Pillar No. 815, Delhi.",
    images: [
      {
        url: "/images/hero-global-gateway.jpg",
        width: 1600,
        height: 899,
        alt: "Royal Wings Tour and Travels — International Aviation & Global Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Wings Tour and Travels | Global Visas, Flights & Dubai Setup",
    description:
      "International visa assistance, flight ticketing, student visas, and Dubai company formation consultancy in Dwarka, Delhi.",
    images: ["/images/hero-global-gateway.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_CONFIG.businessName,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logo.src}`,
    telephone: SITE_CONFIG.whatsapp.displayNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dwarka, Metro Pillar No. 815",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    areaServed: ["Delhi", "Dwarka", "India", "Dubai", "International"],
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "International Visa Assistance" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Domestic and International Flight Ticketing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Thailand and Domestic Tour Packages (Kashmir, Manali, Goa)" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dubai Company Formation and Business Setup" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "International Student Visa Assistance" } },
    ],
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${cormorant.variable}`}>
      <body className="min-h-dvh flex flex-col bg-ivory-50 text-navy-900 antialiased">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
