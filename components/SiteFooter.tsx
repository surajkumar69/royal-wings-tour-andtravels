import Link from "next/link";
import { MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like to connect regarding your travel and consultancy services."
  );

  return (
    <footer className="bg-navy-950 text-slate-200 border-t border-gold-500/25">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="inline-block rounded-xl bg-white p-2 shadow-md ring-1 ring-gold-400/50">
              <img
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={150}
                height={98}
                loading="lazy"
                className="h-16 w-auto object-contain"
              />
            </div>
            <h2 className="font-serif text-xl font-bold text-gold-300">
              {SITE_CONFIG.businessName}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              International visa assistance, domestic and international flight ticketing, student
              visa guidance, and Dubai company formation support from Dwarka, New Delhi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#services" className="hover:text-gold-300 transition-colors">
                  Main Services
                </Link>
              </li>
              <li>
                <Link href="/#why-us" className="hover:text-gold-300 transition-colors">
                  Why Choose Royal Wings
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-gold-300 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-gold-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-gold-300 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#visas" className="hover:text-gold-300 transition-colors">
                  Visa Services (Saudi Hajj &amp; Umrah, Dubai, Oman, Schengen, USA, UK &amp; More)
                </Link>
              </li>
              <li>
                <Link href="/#flights" className="hover:text-gold-300 transition-colors">
                  Flight Ticketing (Domestic &amp; International)
                </Link>
              </li>
              <li>
                <Link href="/#packages" className="hover:text-gold-300 transition-colors">
                  Packages (Hajj &amp; Umrah, Dubai, Thailand, Kashmir, Manali, Goa)
                </Link>
              </li>
              <li>
                <Link href="/#dubai-business" className="hover:text-gold-300 transition-colors">
                  Dubai Company Setup
                </Link>
              </li>
              <li>
                <Link href="/#student-visas" className="hover:text-gold-300 transition-colors">
                  Student Visa Assistance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
              Contact Information
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{SITE_CONFIG.address.full}</span>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-md transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp: {SITE_CONFIG.whatsapp.displayNumber}</span>
            </a>
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-400">
              <Link href="/privacy-policy" className="hover:text-gold-300 underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-gold-300 underline-offset-4 hover:underline"
              >
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-navy-800 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.businessName}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="h-4 w-4 text-gold-500" aria-hidden="true" />
            <span>
              Advisory &amp; documentation consultancy. Final visa or licensing decisions rest with
              respective embassies &amp; authorities.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
