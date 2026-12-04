"use client";

import { useState } from "react";
import { CheckCircle2, Compass, MapPin, MessageCircle, Palmtree } from "lucide-react";
import { TOUR_PACKAGES, type TourPackage } from "@/lib/consultancy-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

const PACKAGE_FILTERS: Array<"All" | TourPackage["category"]> = [
  "All",
  "International",
  "Domestic",
];

export function TourPackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | TourPackage["category"]>("All");

  const visiblePackages =
    selectedCategory === "All"
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((pkg) => pkg.category === selectedCategory);

  const customPackageUrl = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like to enquire about Saudi Arabia Hajj & Umrah, Dubai, Thailand, or Domestic (Kashmir, Manali, Goa) packages."
  );

  return (
    <section
      id="packages"
      className="below-fold-section py-16 sm:py-24 bg-ivory-50 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
              <Palmtree className="h-4 w-4" aria-hidden="true" />
              <span>Featured Visa &amp; Holiday Packages</span>
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Saudi Hajj &amp; Umrah, Dubai, Thailand &amp; Domestic Packages
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Led by our top-preference Saudi Arabia Hajj &amp; Umrah visa packages and Dubai tour
              packages, alongside Thailand holidays and domestic Indian getaways to Kashmir,
              Manali, and Goa.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter tour packages by category"
            className="flex flex-wrap gap-2"
          >
            {PACKAGE_FILTERS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    active
                      ? "bg-navy-900 text-gold-300 shadow-sm"
                      : "border border-slate-300 bg-white text-navy-900 hover:border-gold-500"
                  }`}
                >
                  {category === "All"
                    ? "All Packages"
                    : category === "International"
                      ? "International (Saudi, Dubai, Thailand)"
                      : "Domestic (Kashmir, Manali, Goa)"}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePackages.map((pkg) => {
            const waUrl = buildWhatsAppUrl(pkg.whatsappMessage);
            return (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <img
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-medium text-gold-300 border border-gold-500/35 backdrop-blur-sm">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{pkg.category}</span>
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <p className="text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                      {pkg.regionLabel}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-white drop-shadow">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">{pkg.description}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire on WhatsApp about ${pkg.name}`}
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-gold-300 transition hover:bg-navy-800"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Enquire Package</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom Domestic & International Package Callout */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gold-500/35 bg-navy-900 p-6 text-white shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300 ring-1 ring-gold-400/30">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-gold-300">
                Planning a Custom Family, Honeymoon, or Group Holiday?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Ask us for tailored Saudi Arabia Hajj &amp; Umrah packages, Dubai &amp; Thailand
                holidays, or domestic itineraries across Kashmir, Manali, and Goa.
              </p>
            </div>
          </div>
          <a
            href={customPackageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-bold text-navy-950 shadow transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Customize on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
