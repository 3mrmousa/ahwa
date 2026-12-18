"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DishRow } from "@/components/ui/DishRow";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/components/site/LocaleProvider";

export function MenuTeaser() {
  const { dict } = useLocale();
  const [coffee, drinks] = dict.menu.sections;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionLabel>{dict.menu.eyebrow}</SectionLabel>
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal delay={0.05}>
              <h2 className="text-[clamp(1.9rem,3.8vw,3rem)]">{dict.menu.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-sm leading-loose text-sand-dim">{dict.menu.intro}</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <Button href="/menu" variant="outline">
                {dict.ui.seeAll}
              </Button>
            </Reveal>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {[coffee, drinks].map((section, i) => (
              <Reveal key={section.id} delay={i * 0.08}>
                <h3 className="eyebrow text-brass">{section.title}</h3>
                <ul className="mt-3 divide-y divide-sand/10">
                  {section.dishes.slice(0, 4).map((dish) => (
                    <DishRow key={dish.name} dish={dish} />
                  ))}
                </ul>
                <Link href={`/menu#${section.id}`} className="mt-4 inline-block text-sm font-semibold text-brass hover:text-sand">
                  {section.title} →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
