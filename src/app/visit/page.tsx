"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useLocale } from "@/components/site/LocaleProvider";

export default function VisitPage() {
  const { dict } = useLocale();
  const mapUrl = "https://maps.google.com/?q=Abdel+Khalek+Tharwat+Downtown+Cairo";

  return (
    <>
      <PageHeader eyebrow={dict.visit.eyebrow} title={dict.visit.title} intro={dict.visit.intro} />

      <Container className="pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-card border border-sand/12 bg-coal p-7">
                <div className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brass" />
                  <div>
                    <p className="eyebrow text-sand/40">{dict.ui.address}</p>
                    <p className="mt-1 text-base leading-relaxed text-sand">
                      {dict.visit.addressLines.join("، ")}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-card border border-sand/12 bg-coal p-7">
                <div className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-brass" />
                  <div className="w-full">
                    <p className="eyebrow text-sand/40">{dict.ui.hours}</p>
                    <ul className="mt-2 space-y-2 text-sm">
                      {dict.visit.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-6 border-b border-sand/10 pb-2">
                          <span className="text-sand-dim">{h.days}</span>
                          <span className="tabular-nums text-sand">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs leading-relaxed text-sand/45">{dict.visit.note}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${dict.visit.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 rounded-xl border border-sand/12 px-5 py-4 text-sm text-sand transition-colors hover:border-brass"
                >
                  <Phone className="size-4 text-brass" />
                  <span dir="ltr">{dict.visit.phone}</span>
                </a>
                <a
                  href={`mailto:${dict.visit.email}`}
                  className="flex items-center gap-3 rounded-xl border border-sand/12 px-5 py-4 text-sm text-sand transition-colors hover:border-brass"
                >
                  <Mail className="size-4 text-brass" />
                  {dict.visit.email}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <a
              href={mapUrl}
              className="group relative block h-full min-h-80 overflow-hidden rounded-card border border-sand/12 bg-coal p-8 weave"
            >
              <div className="relative flex h-full flex-col justify-between gap-10">
                <div>
                  <p className="eyebrow text-sand/40">{dict.visit.mapTitle}</p>
                  <p className="mt-3 font-display text-3xl leading-tight text-sand">{dict.visit.addressLines[0]}</p>
                  <p className="mt-1 text-sm text-sand-dim">{dict.visit.addressLines[1]}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-brass">
                    {dict.visit.mapCta}
                    <span aria-hidden className="transition-transform group-hover:-translate-x-1">
                      ←
                    </span>
                  </span>
                  <span className="flex size-12 items-center justify-center rounded-full border border-brass/50 text-brass">
                    <MapPin className="size-5" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
