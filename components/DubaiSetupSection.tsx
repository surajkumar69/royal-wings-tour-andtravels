"use client";

import { useState } from "react";
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  FileText,
  FolderCheck,
  Landmark,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { DUBAI_SETUP_SERVICES, type DubaiSetupService } from "@/lib/consultancy-data";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  handleFieldBlur,
  handleFieldInput,
  submitToWhatsApp,
  type WhatsAppSubmissionState,
} from "@/lib/form-helpers";

const SETUP_ICONS: Record<DubaiSetupService["iconName"], typeof Building2> = {
  Building2,
  Landmark,
  Briefcase,
  FileText,
  FolderCheck,
  Compass,
};

export function DubaiSetupSection() {
  const [submitted, setSubmitted] = useState<WhatsAppSubmissionState | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const result = submitToWhatsApp(event, (data) => {
      const lines = [
        "Hello Royal Wings Tour and Travels, I would like a Dubai Company Formation Enquiry:",
        `• Full Name: ${String(data.get("fullName") || "")}`,
        `• Phone Number: ${String(data.get("phone") || "")}`,
        `• Email Address: ${String(data.get("email") || "")}`,
        `• Business Activity: ${String(data.get("businessActivity") || "")}`,
        `• Preferred Setup Type: ${String(data.get("setupType") || "")}`,
        ...(String(data.get("requirements") || "").trim()
          ? [`• Additional Requirements: ${String(data.get("requirements") || "").trim()}`]
          : []),
      ];
      return lines.join("\n");
    });

    if (result) {
      setSubmitted(result);
    }
  };

  return (
    <section
      id="dubai-business"
      className="below-fold-section relative isolate bg-navy-900 py-16 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,rgba(201,162,63,0.12),transparent_55%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro + Corporate Skyline Visual */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              Dubai Company Formation &amp; Business Setup
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Start Your Business in Dubai
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Explore business opportunities in Dubai with professional company formation and setup
              assistance.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              From choosing between Free Zone and Mainland structures to preparing shareholder
              documentation and trade registration files, we guide entrepreneurs through every
              preparatory step.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-gold-400/35 shadow-2xl">
              <img
                src="/images/dubai-difc-corporate.jpg"
                alt="Dubai commercial skyscrapers along Sheikh Zayed Road financial corridor"
                width={1280}
                height={960}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Six Dubai Business Setup Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DUBAI_SETUP_SERVICES.map((item) => {
            const Icon = SETUP_ICONS[item.iconName];
            const waUrl = buildWhatsAppUrl(item.whatsappMessage);

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-gold-500/25 bg-navy-800/75 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold-400/70"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300 ring-1 ring-gold-400/30">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>

                  <ul className="mt-4 space-y-1.5 text-xs text-gold-300/90">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-700">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire on WhatsApp about ${item.title}`}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-gold-400/50 bg-navy-900 px-4 py-2 text-sm font-semibold text-gold-300 transition hover:bg-gold-gradient hover:text-navy-950"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Dubai Company Setup Enquiry Form */}
        <div className="mt-14 rounded-3xl bg-white p-6 text-navy-900 shadow-2xl sm:p-10">
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 id="dubai-form-heading" className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Dubai Business Setup Consultation Form
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Tell us your intended business activity and preferred UAE jurisdiction to begin a
                WhatsApp consultation.
              </p>
            </div>
            <p className="inline-flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-950 max-w-md">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span>
                We provide formation and documentation guidance only and do not guarantee trade
                licenses, government approvals, timelines, or legal outcomes.
              </span>
            </p>
          </div>

          <form
            aria-labelledby="dubai-form-heading"
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 grid gap-6 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="dubai-full-name" className="block text-sm font-semibold text-navy-900">
                Full Name <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="dubai-full-name"
                name="fullName"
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
                Please enter your full name.
              </span>
            </div>

            <div>
              <label htmlFor="dubai-phone" className="block text-sm font-semibold text-navy-900">
                Phone Number <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="dubai-phone"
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
                Please enter a valid contact phone number.
              </span>
            </div>

            <div>
              <label htmlFor="dubai-email" className="block text-sm font-semibold text-navy-900">
                Email Address <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <span id="dubai-email-hint" className="mt-1 block text-xs text-slate-500">
                Format: name@company.com
              </span>
              <input
                id="dubai-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby="dubai-email-hint"
                placeholder="you@example.com"
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-1.5 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Enter an email address in the format name@example.com.
              </span>
            </div>

            <div>
              <label htmlFor="dubai-activity" className="block text-sm font-semibold text-navy-900">
                Business Activity <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <span id="dubai-activity-hint" className="mt-1 block text-xs text-slate-500">
                e.g., IT Consulting, General Trading, E-commerce, Logistics
              </span>
              <input
                id="dubai-activity"
                name="businessActivity"
                type="text"
                required
                aria-describedby="dubai-activity-hint"
                placeholder="Describe your proposed business activity"
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-1.5 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Please specify your planned business activity.
              </span>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="dubai-setup-type" className="block text-sm font-semibold text-navy-900">
                Preferred Setup Type <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <select
                id="dubai-setup-type"
                name="setupType"
                required
                defaultValue=""
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onChange={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
              >
                <option value="" disabled>
                  Select preferred Dubai setup type
                </option>
                <option value="Free Zone Company Setup">Free Zone Company Setup</option>
                <option value="Mainland Company Setup">Mainland Company Setup</option>
                <option value="New Company Formation Consultation">
                  Not Sure — Need Business Setup Consultation
                </option>
              </select>
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Please choose a preferred setup type.
              </span>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="dubai-requirements" className="block text-sm font-semibold text-navy-900">
                Additional Requirements
              </label>
              <textarea
                id="dubai-requirements"
                name="requirements"
                rows={3}
                placeholder="Number of shareholders, visa allocation questions, office space preferences..."
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-ivory-50 px-4 py-3 text-navy-900"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-3.5 text-sm font-bold text-navy-950 shadow-lg transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Business Enquiry on WhatsApp</span>
              </button>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    Dubai setup enquiry ready.{" "}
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
    </section>
  );
}
