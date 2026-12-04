import { CheckCircle2, GraduationCap, MessageCircle } from "lucide-react";
import { STUDENT_VISA_DESTINATIONS } from "@/lib/consultancy-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function StudentVisaSection() {
  return (
    <section id="student-visas" className="below-fold-section py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>International Education Pathways</span>
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Student Visa Services
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Dedicated student visa application guidance and pre-departure travel assistance for
            leading international study destinations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDENT_VISA_DESTINATIONS.map((item) => {
            const waUrl = buildWhatsAppUrl(item.whatsappMessage);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-ivory-50 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold text-gold-300 border border-gold-500/35">
                    {item.country}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs text-slate-700">
                      {item.guidancePoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire on WhatsApp about ${item.title}`}
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-gold-300 transition hover:bg-navy-800"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Student Visa Enquiry</span>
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
