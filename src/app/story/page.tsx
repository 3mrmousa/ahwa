"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale } from "@/components/site/LocaleProvider";

export default function StoryPage() {
  const { dict } = useLocale();

  return (
    <>
      <PageHeader eyebrow={dict.story.eyebrow} title={dict.story.title} intro={dict.story.paragraphs[0]} />

      <Container className="pb-8">
        <Reveal kind="mask">
          <div className="relative aspect-16/9 overflow-hidden rounded-[1.5rem]">
            <Image
              src="/images/interior.jpg"
              alt={dict.gallery.shots[5].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
          </div>
        </Reveal>
      </Container>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionLabel>{dict.intro.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <blockquote className="mt-6 border-s-2 border-brass ps-5">
                <p className="font-display text-2xl leading-relaxed text-sand">{dict.story.quote}</p>
                <footer className="mt-3 text-xs uppercase tracking-wider text-sand/50">{dict.story.quoteBy}</footer>
              </blockquote>
            </Reveal>
          </div>
          <div>
            {dict.story.paragraphs.slice(1).map((p, i) => (
              <Reveal key={i} delay={0.05 + i * 0.06}>
                <p className="mb-5 text-base leading-loose text-sand-dim">{p}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {dict.story.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-card border border-sand/12 bg-coal p-7">
                  <span className="font-display text-2xl text-brass">◆</span>
                  <h3 className="mt-4 text-xl">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand-dim">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                <Image src="/images/dallah.jpg" alt={dict.gallery.shots[2].alt} fill sizes="(max-width: 640px) 92vw, 46vw" className="object-cover" />
              </div>
              <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                <Image src="/images/backgammon.jpg" alt={dict.gallery.shots[4].alt} fill sizes="(max-width: 640px) 92vw, 46vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
