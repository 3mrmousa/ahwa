"use client";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale } from "@/components/site/LocaleProvider";

export function Intro() {
  const { dict } = useLocale();

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionLabel>{dict.intro.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)]">{dict.intro.title}</h2>
          </Reveal>
        </div>

        <div>
          {dict.intro.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.05 + i * 0.06}>
              <p className="mb-5 text-base leading-loose text-sand-dim">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.18}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-sand/12 pt-8 sm:grid-cols-4">
              {dict.intro.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-3xl text-brass">{stat.value}</dt>
                  <dd className="mt-1 text-[0.7rem] uppercase tracking-wider text-sand/50">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
