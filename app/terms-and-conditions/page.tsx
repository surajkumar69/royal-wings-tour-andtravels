import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions for Royal Wings Tour and Travels covering visa guidance, flight booking enquiries, student visa assistance, and Dubai business setup consultancy.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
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

        <h1 className="mt-6 font-serif text-4xl font-bold text-navy-900">Terms and Conditions</h1>
        <p className="mt-2 text-sm text-slate-500">
          {SITE_CONFIG.businessName} &bull; {SITE_CONFIG.address.full}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">1. Consultancy Scope</h2>
            <p className="mt-2">
              {SITE_CONFIG.businessName} provides advisory, documentation preparation, and enquiry
              support for international visas, student visas, domestic and international flight
              ticketing, and Dubai company formation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              2. No Guarantee of Approvals or Timelines
            </h2>
            <p className="mt-2">
              All visa decisions, embassy processing times, immigration outcomes, and UAE company
              formation or trade licensing approvals are determined solely by the relevant
              government authorities, embassies, consulates, and free zone or mainland registrars.
              We do not guarantee visa approvals, trade licenses, or processing timelines.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              3. Flight Ticketing Enquiries
            </h2>
            <p className="mt-2">
              Submitting a flight enquiry form on this website initiates a fare and itinerary
              consultation via WhatsApp. Airfares and seat availability remain subject to airline
              inventory and carrier fare rules until a ticket is formally issued and confirmed.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              4. Accuracy of Client Information
            </h2>
            <p className="mt-2">
              Clients are responsible for ensuring that all passport details, academic records,
              corporate KYC documents, and travel information shared during consultation are
              accurate and authentic.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-navy-900">5. Office Contact</h2>
            <p className="mt-2">
              For clarifications regarding our services, contact {SITE_CONFIG.businessName} at{" "}
              {SITE_CONFIG.address.full} or via WhatsApp on {SITE_CONFIG.whatsapp.displayNumber}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
