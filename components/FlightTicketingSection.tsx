"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Info, MessageCircle, Plane } from "lucide-react";
import { FLIGHT_HIGHLIGHTS } from "@/lib/consultancy-data";
import {
  handleFieldBlur,
  handleFieldInput,
  submitToWhatsApp,
  type WhatsAppSubmissionState,
} from "@/lib/form-helpers";

export function FlightTicketingSection() {
  const [tripType, setTripType] = useState<"One-Way" | "Round-Trip">("Round-Trip");
  const [submitted, setSubmitted] = useState<WhatsAppSubmissionState | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const result = submitToWhatsApp(event, (data) => {
      const passengerName = String(data.get("passengerName") || "");
      const departureCity = String(data.get("departureCity") || "");
      const destinationCity = String(data.get("destinationCity") || "");
      const travelDate = String(data.get("travelDate") || "");
      const returnDate = String(data.get("returnDate") || "").trim();
      const passengers = String(data.get("passengers") || "1");
      const selectedTrip = String(data.get("tripType") || tripType);
      const requirements = String(data.get("requirements") || "").trim();

      const lines = [
        "Hello Royal Wings Tour and Travels, I would like to submit a Flight Ticketing Enquiry:",
        `• Passenger Name: ${passengerName}`,
        `• Trip Type: ${selectedTrip}`,
        `• Departure City: ${departureCity}`,
        `• Destination City: ${destinationCity}`,
        `• Travel Date: ${travelDate}`,
        ...(selectedTrip === "Round-Trip" && returnDate ? [`• Return Date: ${returnDate}`] : []),
        `• Number of Passengers: ${passengers}`,
        ...(requirements ? [`• Additional Requirements: ${requirements}`] : []),
      ];
      return lines.join("\n");
    });

    if (result) {
      setSubmitted(result);
    }
  };

  return (
    <section id="flights" className="below-fold-section py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Architectural Showcase Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 text-white shadow-2xl">
          <img
            src="/images/flights-airport-terminal.jpg"
            alt="Modern international airport terminal concourse with architectural arches"
            width={1600}
            height={1076}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/65"
          />

          <div className="relative z-10 grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">
                <Plane className="h-4 w-4" aria-hidden="true" />
                <span>Flight Ticketing Services</span>
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Domestic &amp; International Flight Booking Assistance
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
                Whether you need flexible one-way fares, coordinated round-trip itineraries for
                visa applications, or multi-city international connections, our ticketing desk
                prepares tailored route options for your journey.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {FLIGHT_HIGHLIGHTS.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-gold-400/25 bg-navy-950/70 px-4 py-3 backdrop-blur-sm"
                  >
                    <h3 className="text-sm font-semibold text-gold-300">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-300">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* WhatsApp Flight Enquiry Form */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-ivory-50 p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-6">
            <div>
              <h3 id="flight-form-heading" className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Request a Flight Quote on WhatsApp
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Share your route and dates below to send a prefilled enquiry directly to our
                ticketing desk.
              </p>
            </div>
            <p className="inline-flex items-start gap-2 rounded-xl border border-navy-900/15 bg-white px-4 py-2.5 text-xs text-slate-600 max-w-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              <span>
                Bookings are handled via personal fare enquiry and confirmation — we do not display
                automated live airline inventory.
              </span>
            </p>
          </div>

          <form
            aria-labelledby="flight-form-heading"
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 grid gap-6 sm:grid-cols-2"
          >
            {/* Trip Type Radio Buttons */}
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-semibold text-navy-900">
                Journey Type <span className="text-red-700" aria-hidden="true">*</span>
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-4">
                {(["One-Way", "Round-Trip"] as const).map((option) => (
                  <label
                    key={option}
                    className={`inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                      tripType === option
                        ? "border-navy-900 bg-navy-900 text-gold-300 shadow-sm"
                        : "border-slate-300 bg-white text-navy-900 hover:border-gold-500"
                    }`}
                  >
                    <input
                      type="radio"
                      name="tripType"
                      value={option}
                      checked={tripType === option}
                      onChange={() => setTripType(option)}
                      className="h-4 w-4 accent-gold-500"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="flight-passenger-name" className="block text-sm font-semibold text-navy-900">
                Passenger Name <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="flight-passenger-name"
                name="passengerName"
                type="text"
                required
                autoComplete="name"
                placeholder="Enter primary passenger full name"
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Please enter the passenger name.
              </span>
            </div>

            <div>
              <label htmlFor="flight-passengers" className="block text-sm font-semibold text-navy-900">
                Number of Passengers <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="flight-passengers"
                name="passengers"
                type="text"
                inputMode="numeric"
                pattern="[1-9][0-9]*"
                defaultValue="1"
                required
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Enter a valid passenger count (1 or more).
              </span>
            </div>

            <div>
              <label htmlFor="flight-departure" className="block text-sm font-semibold text-navy-900">
                Departure City <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="flight-departure"
                name="departureCity"
                type="text"
                required
                placeholder="e.g., New Delhi (DEL)"
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Please enter your departure city.
              </span>
            </div>

            <div>
              <label htmlFor="flight-destination" className="block text-sm font-semibold text-navy-900">
                Destination City <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="flight-destination"
                name="destinationCity"
                type="text"
                required
                placeholder="e.g., Dubai (DXB) / London (LHR)"
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Please enter your destination city.
              </span>
            </div>

            <div>
              <label htmlFor="flight-travel-date" className="block text-sm font-semibold text-navy-900">
                Travel Date <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input
                id="flight-travel-date"
                name="travelDate"
                type="date"
                required
                onBlur={(e) => handleFieldBlur(e.currentTarget)}
                onInput={(e) => handleFieldInput(e.currentTarget)}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900"
              />
              <span className="rw-error-msg">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Please select your preferred travel date.
              </span>
            </div>

            <div>
              <label htmlFor="flight-return-date" className="block text-sm font-semibold text-navy-900">
                Return Date <span className="text-xs font-normal text-slate-500">(Optional)</span>
              </label>
              <input
                id="flight-return-date"
                name="returnDate"
                type="date"
                disabled={tripType === "One-Way"}
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="flight-requirements" className="block text-sm font-semibold text-navy-900">
                Additional Requirements
              </label>
              <textarea
                id="flight-requirements"
                name="requirements"
                rows={3}
                placeholder="Preferred cabin class, baggage needs, flexible dates, or airline preferences..."
                className="rw-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-gold-300 shadow-lg transition hover:bg-navy-800"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Flight Enquiry on WhatsApp</span>
              </button>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    WhatsApp enquiry prepared.{" "}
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
