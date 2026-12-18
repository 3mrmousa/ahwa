"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale } from "@/components/site/LocaleProvider";

export function GalleryStrip() {
  const { dict } = useLocale();
  const shots = [dict.gallery.shots[1], dict.gallery.shots[3], dict.gallery.shots[4], dict.gallery.shots[7]];

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <SectionLabel>{dict.gallery.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)]">{dict.gallery.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link href="/gallery" className="text-sm font-semibold text-brass hover:text-sand">
              {dict.ui.seeAll} →
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shots.map((shot, i) => (
            <Reveal key={shot.src} kind="scale" delay={i * 0.06}>
              <figure className="group relative aspect-3/4 overflow-hidden rounded-xl">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-3 text-xs text-sand opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
