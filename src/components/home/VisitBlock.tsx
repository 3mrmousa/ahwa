"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/components/site/LocaleProvider";

export function VisitBlock() {
  const { dict } = useLocale();
  const mapUrl = "https://maps.google.com/?q=Abdel+Khalek+Tharwat+Downtown+Cairo";

  return (
    <section className="pb-4">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-sand/12 bg-coal">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <SectionLabel>{dict.visit.eyebrow}</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)]">{dict.visit.title}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-md text-sm leading-loose text-sand-dim">{dict.visit.intro}</p>
              </Reveal>
              <Reveal delay={0.16} className="mt-8">
                <Button href={mapUrl}>{dict.ui.openMaps}</Button>
              </Reveal>
            </div>

            <div className="grid gap-6">
              <Reveal delay={0.1}>
                <div className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brass" />
                  <div>
                    <p className="eyebrow text-sand/40">{dict.ui.address}</p>
                    <p className="mt-1 text-sm leading-relaxed text-sand">
                      {dict.visit.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-brass" />
                  <div className="w-full">
                    <p className="eyebrow text-sand/40">{dict.ui.hours}</p>
                    <ul className="mt-1 space-y-1 text-sm">
                      {dict.visit.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-4">
                          <span className="text-sand-dim">{h.days}</span>
                          <span className="tabular-nums text-sand">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-brass" />
                  <div>
                    <p className="eyebrow text-sand/40">{dict.ui.phone}</p>
                    <a
                      href={`tel:${dict.visit.phone.replace(/\s/g, "")}`}
                      dir="ltr"
                      className="mt-1 block text-sm text-sand hover:text-brass"
                    >
                      {dict.visit.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
          <p className="border-t border-sand/10 px-8 py-4 text-xs text-sand/45 sm:px-12">{dict.visit.note}</p>
        </div>
      </Container>
    </section>
  );
}
