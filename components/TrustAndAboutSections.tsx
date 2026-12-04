import {
  Building2,
  ClipboardCheck,
  Globe2,
  GraduationCap,
  MessageCircle,
  MessageSquareHeart,
  PlaneTakeoff,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS, WHY_CHOOSE_ITEMS } from "@/lib/consultancy-data";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

const TRUST_ICONS = {
  Globe2,
  PlaneTakeoff,
  Building2,
  GraduationCap,
  ClipboardCheck,
  MessageSquareHeart,
} as const;

export function TrustAndAboutSections() {
  const aboutWhatsappUrl = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like to schedule a consultation."
  );

  return (
    <>
      {/* Why Choose Royal Wings */}
      <section
        id="why-us"
        className="below-fold-section py-16 sm:py-24 bg-ivory-50 border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
              Consultancy Standards
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Why Choose Royal Wings?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clear communication, organized paperwork guidance, and unified travel and business
              setup support under one roof.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = TRUST_ICONS[item.iconName];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-gold-500/60 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works — 4 Step Process */}
      <section id="how-it-works" className="below-fold-section py-16 sm:py-24 bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              Simple Four-Step Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-base text-slate-300">
              A straightforward path from your first WhatsApp message to organized documentation
              and booking readiness.
            </p>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <li
                key={item.step}
                className="relative rounded-2xl border border-gold-500/30 bg-navy-800/80 p-6 backdrop-blur-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient font-serif text-lg font-bold text-navy-950 shadow">
                  {item.step}
                </span>
                <h3 className="mt-5 font-serif text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="below-fold-section py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-3xl border border-slate-200 bg-ivory-50 p-7 shadow-sm sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-md ring-1 ring-gold-500/30 text-center">
                <img
                  src={SITE_CONFIG.logo.src}
                  alt={SITE_CONFIG.logo.alt}
                  width={360}
                  height={236}
                  loading="lazy"
                  className="mx-auto h-auto w-full object-contain"
                />
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold tracking-wider text-navy-800 uppercase">
                  {SITE_CONFIG.address.full}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">About Us</p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Personalized Guidance for Global Travel &amp; Business
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                Royal Wings Tour and Travels provides Saudi Arabia Hajj &amp; Umrah visa packages,
                Dubai and global international visa assistance, domestic and international flight
                ticketing, student visa guidance, curated Thailand and Indian domestic holiday
                packages (including Kashmir, Manali, and Goa), and Dubai company formation
                assistance. Our goal is to make international travel and business opportunities
                easier to explore through professional guidance and personalized support.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Serving travelers, students, families, and founders from our Dwarka office near
                Metro Pillar No. 815 in New Delhi, we focus on transparent checklists, responsive
                WhatsApp communication, and careful documentation support.
              </p>

              <div className="mt-7">
                <a
                  href={aboutWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-navy-900 px-7 py-3 text-sm font-semibold text-gold-300 shadow-md transition hover:bg-navy-800"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Connect With Our Consultancy</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
