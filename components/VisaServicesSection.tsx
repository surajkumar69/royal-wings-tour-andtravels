"use client";

import { useState } from "react";
import { CheckCircle2, FileText, Globe2, MessageCircle } from "lucide-react";
import { VISA_DESTINATIONS, type VisaDestination } from "@/lib/consultancy-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

const REGIONS: Array<"All" | VisaDestination["region"]> = [
  "All",
  "Middle East",
  "Europe & UK",
  "Americas & Pacific",
  "Global",
];

export function VisaServicesSection() {
  const [selectedRegion, setSelectedRegion] = useState<"All" | VisaDestination["region"]>("All");

  const visibleDestinations =
    selectedRegion === "All"
      ? VISA_DESTINATIONS
      : VISA_DESTINATIONS.filter((item) => item.region === selectedRegion);

  return (
    <section id="visas" className="below-fold-section py-16 sm:py-24 bg-ivory-50 border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
              International Visa Assistance
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Saudi Hajj &amp; Umrah, Dubai &amp; Global Visas
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Priority assistance for Saudi Arabia (Hajj &amp; Umrah Visa Packages) and Dubai
              Visas, alongside Oman (Muscat), Schengen, USA, UK, Canada, Australia, and worldwide
              destinations.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter visa destinations by region"
            className="flex flex-wrap gap-2"
          >
            {REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedRegion(region)}
                  className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    active
                      ? "bg-navy-900 text-gold-300 shadow-sm"
                      : "border border-slate-300 bg-white text-navy-900 hover:border-gold-500"
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDestinations.map((dest) => {
            const waUrl = buildWhatsAppUrl(dest.whatsappMessage);
            return (
              <article
                key={dest.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <img
                    src={dest.image}
                    alt={dest.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-medium text-gold-300 border border-gold-500/30 backdrop-blur-sm">
                    <Globe2 className="h-3 w-3" aria-hidden="true" />
                    <span>{dest.region}</span>
                  </span>
                  <h3 className="absolute bottom-3 left-4 font-serif text-2xl font-bold text-white drop-shadow">
                    {dest.name}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">{dest.description}</p>

                    <div className="mt-4 rounded-xl bg-ivory-50 p-3.5 border border-slate-200/70">
                      <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-navy-900 uppercase">
                        <FileText className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                        <span>Documentation Guidance</span>
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                        {dest.documentationGuidance.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp Enquiry for ${dest.name}`}
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-gold-300 transition hover:bg-navy-800"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
