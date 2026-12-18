"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { useLocale } from "@/components/site/LocaleProvider";

export default function GalleryPage() {
  const { dict, dir } = useLocale();
  const [emblaRef, embla] = useEmblaCarousel(
    { loop: true, direction: dir, align: "start" },
    [Autoplay({ delay: 4200, stopOnInteraction: false })],
  );
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  const shots = dict.gallery.shots;

  return (
    <>
      <PageHeader eyebrow={dict.gallery.eyebrow} title={dict.gallery.title} intro={dict.gallery.intro} />

      <Container className="pb-6">
        <div className="overflow-hidden rounded-[1.5rem]" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {shots.map((shot) => (
              <div key={shot.src} className="min-w-0 flex-[0_0_100%] pe-3 sm:flex-[0_0_62%]">
                <figure className="relative aspect-4/3 overflow-hidden rounded-[1.5rem]">
                  <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 640px) 100vw, 62vw" className="object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 text-sm text-sand">
                    {shot.caption}
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-1.5">
            {shots.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                aria-label={`${i + 1}`}
                onClick={() => embla?.scrollTo(i)}
                className={cn("h-1 rounded-full transition-all", selected === i ? "w-8 bg-brass" : "w-3 bg-sand/25")}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              aria-label="Previous"
              className="inline-flex size-10 items-center justify-center rounded-full border border-sand/20 text-sand hover:border-brass hover:text-brass"
            >
              <ArrowRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              aria-label="Next"
              className="inline-flex size-10 items-center justify-center rounded-full border border-sand/20 text-sand hover:border-brass hover:text-brass"
            >
              <ArrowLeft className="size-4" />
            </button>
          </div>
        </div>
      </Container>

      <Container className="pb-20">
        <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {shots.map((shot, i) => (
            <Reveal key={shot.src} kind="scale" delay={(i % 3) * 0.05}>
              <figure className="group relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-ink/90 to-transparent p-4 text-xs text-sand opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
