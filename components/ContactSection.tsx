"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import {
  handleFieldBlur,
  handleFieldInput,
  submitToWhatsApp,
  type WhatsAppSubmissionState,
} from "@/lib/form-helpers";

export function ContactSection() {
  const [submitted, setSubmitted] = useState<WhatsAppSubmissionState | null>(null);

  const directWhatsappUrl = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like to get in touch regarding your services."
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const result = submitToWhatsApp(event, (data) => {
      const lines = [
        "Hello Royal Wings Tour and Travels, General Contact Enquiry:",
        `• Name: ${String(data.get("name") || "")}`,
        `• Phone / WhatsApp: ${String(data.get("phone") || "")}`,
        ...(String(data.get("email") || "").trim()
          ? [`• Email: ${String(data.get("email") || "").trim()}`]
          : []),
        `• Service Required: ${String(data.get("service") || "")}`,
        `• Message: ${String(data.get("message") || "")}`,
      ];
      return lines.join("\n");
    });

    if (result) {
      setSubmitted(result);
    }
  };

  return (
    <section
      id="contact"
      className="below-fold-section py-16 sm:py-24 bg-ivory-50 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            Visit or Message Us
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Contact Royal Wings Tour and Travels
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Reach us directly on WhatsApp or visit our consultancy office in Dwarka, New Delhi.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Address, Direct WhatsApp, Verified Location Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-serif text-2xl font-bold text-navy-900">
                {SITE_CONFIG.businessName}
              </h3>

              <div className="mt-5 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900">Office Address</p>
                    <p className="mt-0.5 text-slate-600">{SITE_CONFIG.address.full}</p>
                    <a
                      href={SITE_CONFIG.address.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803d] text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900">Primary WhatsApp Desk</p>
                    <p className="mt-0.5 text-slate-600">{SITE_CONFIG.whatsapp.displayNumber}</p>
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold text-gold-300 transition hover:bg-navy-800"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Start WhatsApp Chat</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Google Map showing Dwarka, Metro Pillar No. 815, New Delhi, India"
                src={SITE_CONFIG.address.mapsEmbedUrl}
                width={600}
                height={300}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <h3 id="contact-form-heading" className="font-serif text-2xl font-bold text-navy-900">
              Send an Enquiry
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Fill out your enquiry details and send them directly to our WhatsApp consultancy desk.
            </p>

            <form
              aria-labelledby="contact-form-heading"
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 grid gap-5 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-navy-900">
                  Full Name <span className="text-red-700" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  onBlur={(e) => handleFieldBlur(e.currentTarget)}
                  onInput={(e) => handleFieldInput(e.currentTarget)}
                  className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
                />
                <span className="rw-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please enter your name.
                </span>
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy-900">
                  Phone / WhatsApp Number <span className="text-red-700" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 98XXXXXXXX"
                  onBlur={(e) => handleFieldBlur(e.currentTarget)}
                  onInput={(e) => handleFieldInput(e.currentTarget)}
                  className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
                />
                <span className="rw-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please enter a valid phone number.
                </span>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-navy-900">
                  Email Address <span className="text-xs font-normal text-slate-500">(Optional)</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  onBlur={(e) => handleFieldBlur(e.currentTarget)}
                  onInput={(e) => handleFieldInput(e.currentTarget)}
                  className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
                />
                <span className="rw-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please enter a valid email address.
                </span>
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-sm font-semibold text-navy-900">
                  Service Interest <span className="text-red-700" aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  defaultValue=""
                  onBlur={(e) => handleFieldBlur(e.currentTarget)}
                  onChange={(e) => handleFieldInput(e.currentTarget)}
                  className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="Saudi Arabia Hajj & Umrah Visa Package">
                    Saudi Arabia – Hajj &amp; Umrah Visa Package
                  </option>
                  <option value="Dubai Visa">Dubai Visa</option>
                  <option value="International Visa Assistance">
                    International Visa Assistance (Oman, Schengen, USA, UK, Canada &amp; More)
                  </option>
                  <option value="Flight Ticketing (Domestic / International)">
                    Flight Ticketing (Domestic / International)
                  </option>
                  <option value="Tour Packages (Hajj & Umrah / Dubai / Thailand / Kashmir / Manali / Goa)">
                    Tour Packages (Saudi, Dubai, Thailand, Kashmir, Manali, Goa)
                  </option>
                  <option value="Dubai Company Formation & Setup">
                    Dubai Company Formation &amp; Setup
                  </option>
                  <option value="Student Visa Assistance">Student Visa Assistance</option>
                  <option value="General Travel Consultation">General Travel Consultation</option>
                </select>
                <span className="rw-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please select the service you are enquiring about.
                </span>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="block text-sm font-semibold text-navy-900">
                  Your Message <span className="text-red-700" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share your destination, travel dates, or consultancy question..."
                  onBlur={(e) => handleFieldBlur(e.currentTarget)}
                  onInput={(e) => handleFieldInput(e.currentTarget)}
                  className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
                />
                <span className="rw-error-msg">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Please enter a brief message for your enquiry.
                </span>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-3.5 text-sm font-bold text-navy-950 shadow-md transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Submit via WhatsApp</span>
                </button>

                {submitted && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>
                      Enquiry ready.{" "}
                      <a
                        href={submitted.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline"
                      >
                        Open WhatsApp again
                      </a>
                    </span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
