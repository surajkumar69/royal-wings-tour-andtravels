import Link from "next/link";
import { ArrowRight, Building2, FileCheck2, MessageCircle, Plane } from "lucide-react";
import { HERO_HIGHLIGHTS } from "@/lib/consultancy-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

const HIGHLIGHT_ICONS = [FileCheck2, Plane, Building2] as const;

export function HeroSection() {
  const heroWhatsappUrl = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like to enquire about International Visas, Flight Bookings, or Dubai Business Setup."
  );

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      {/* LCP Hero Image — high priority, eager loading, explicit dimensions */}
      <img
        src="/images/hero-global-gateway.jpg"
        alt="Commercial wide-body aircraft at an illuminated international airport concourse at twilight"
        width={1600}
        height={899}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-55"
      />

      {/* Cinematic Dark Navy Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/90 via-navy-900/75 to-navy-950/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(201,162,63,0.18),transparent_55%)]"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-navy-900/80 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-300 uppercase backdrop-blur-sm">
            <span>Royal Wings Tour and Travels</span>
            <span aria-hidden="true">&bull;</span>
            <span>Dwarka, Delhi</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
            Your Gateway to{" "}
            <span className="text-gold-gradient">Global Opportunities</span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            Your Trusted Partner for International Visas, Flight Bookings and Dubai Business
            Setup.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#services"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-bold tracking-wide text-navy-950 shadow-xl transition hover:brightness-110"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <a
              href={heroWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-gold-400/60 bg-navy-900/80 px-7 py-3.5 text-sm font-semibold text-gold-300 backdrop-blur-md transition hover:bg-navy-800 hover:border-gold-300"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Three Prominent Service Highlights */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16">
          {HERO_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx];
            return (
              <Link
                key={item.title}
                href={item.href}
                className="glass-navy group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-gold-400/60"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300 ring-1 ring-gold-400/30 transition group-hover:bg-gold-500/25">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white group-hover:text-gold-300 transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-snug text-slate-300">{item.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
