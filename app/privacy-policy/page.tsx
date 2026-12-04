import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Royal Wings Tour and Travels, Dwarka, Delhi — how enquiry and consultation information shared via our website and WhatsApp is handled.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <h1 className="mt-6 font-serif text-4xl font-bold text-navy-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">
          {SITE_CONFIG.businessName} &bull; {SITE_CONFIG.address.full}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">1. Information You Share</h2>
            <p className="mt-2">
              When you submit an enquiry form on our website for visa assistance, flight ticketing,
              student visas, or Dubai company setup, the details you enter (such as your name, phone
              number, email address, travel itinerary, or business activity) are formatted locally in
              your browser to open a WhatsApp conversation directly with{" "}
              {SITE_CONFIG.businessName}.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              2. How We Use Enquiry Details
            </h2>
            <p className="mt-2">
              Information you provide during consultation is used solely to respond to your enquiry,
              outline required documentation checklists, prepare flight fare options, or provide
              Dubai business setup guidance. We do not sell or rent client enquiry details to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              3. Third-Party Services
            </h2>
            <p className="mt-2">
              Clicking any WhatsApp enquiry link or form submission opens WhatsApp (a service
              operated by Meta Platforms), and viewing our embedded location map loads Google Maps.
              Your interactions within those platforms are governed by their respective privacy
              policies.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">4. Contact Us</h2>
            <p className="mt-2">
              If you have questions about how your enquiry information is handled, please reach out
              to {SITE_CONFIG.businessName} at {SITE_CONFIG.address.full} or via WhatsApp at{" "}
              {SITE_CONFIG.whatsapp.displayNumber}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
