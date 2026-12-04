import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  GraduationCap,
  MessageCircle,
  Plane,
} from "lucide-react";
import { MAIN_SERVICES, type MainService } from "@/lib/consultancy-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

const ICON_MAP: Record<MainService["iconName"], typeof FileCheck2> = {
  FileCheck2,
  Plane,
  Building2,
  GraduationCap,
};

export function MainServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal-on-scroll">
          <p className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            Core Consultancy Pillars
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Tailored Global Travel &amp; Business Services
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Four specialized divisions designed to guide travelers, students, and entrepreneurs with
            clear documentation and dedicated personal support.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {MAIN_SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const waUrl = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <article
                key={service.id}
                className="reveal-on-scroll group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-ivory-50 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/20 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/90 px-3 py-1 text-xs font-semibold tracking-wide text-gold-300 border border-gold-500/35 backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{service.subtitle}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-navy-900">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80">
                    <Link
                      href={service.sectionHref}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-navy-900/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-gold-300 transition hover:bg-navy-800"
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
