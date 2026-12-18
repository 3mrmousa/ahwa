"use client";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { useLocale } from "@/components/site/LocaleProvider";

/** The opening block of every inner page. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  const { locale } = useLocale();

  return (
    <section className="relative overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-16">
      <div aria-hidden className="pointer-events-none absolute -top-40 start-1/4 size-[34rem] rounded-full bg-oxblood/25 blur-[130px]" />
      <Container className="relative">
        <Reveal>
          <SectionLabel>{eyebrow}</SectionLabel>
        </Reveal>
        <Reveal delay={0.06}>
          <h1
          className={cn(
            "mt-6 max-w-3xl",
            locale === "en" ? "text-[clamp(2rem,4vw,3.2rem)]" : "text-[clamp(2.4rem,5.4vw,4.2rem)]",
          )}
        >{title}</h1>
        </Reveal>
        {intro ? (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-dim">{intro}</p>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
