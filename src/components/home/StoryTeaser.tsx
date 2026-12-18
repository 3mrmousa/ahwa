"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/components/site/LocaleProvider";

export function StoryTeaser() {
  const { dict } = useLocale();

  return (
    <section className="relative overflow-hidden bg-teal/25 py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionLabel>{dict.story.eyebrow}</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)]">{dict.story.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-sm leading-loose text-sand-dim">{dict.story.paragraphs[0]}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <blockquote className="mt-8 border-s-2 border-brass ps-5">
              <p className="font-display text-2xl leading-relaxed text-sand">{dict.story.quote}</p>
              <footer className="mt-2 text-xs uppercase tracking-wider text-sand/50">{dict.story.quoteBy}</footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.22} className="mt-8">
            <Button href="/story" variant="outline">
              {dict.nav.story}
            </Button>
          </Reveal>
        </div>

        <Reveal kind="mask">
          <div className="relative aspect-4/5 overflow-hidden rounded-[1.5rem]">
            <Image
              src="/images/warm.jpg"
              alt={dict.gallery.shots[5].alt}
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
