"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";
import { useLocale } from "@/components/site/LocaleProvider";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { dict, locale } = useLocale();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero-line]", { yPercent: 120, duration: 1.05, stagger: 0.09 })
        .from("[data-hero-fade]", { y: 22, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.65")
        .from("[data-hero-photo]", { clipPath: "inset(100% 0 0 0)", duration: 1.3, ease: "power3.inOut" }, 0.1)
        .from("[data-hero-stamp]", { scale: 0.5, opacity: 0, duration: 0.9, ease: "back.out(1.6)" }, 0.9);
    },
    { scope: root, dependencies: [locale] },
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-16 pt-6 sm:pb-24 sm:pt-10">
      <div aria-hidden className="pointer-events-none absolute -top-56 end-[-10rem] size-[42rem] rounded-full bg-oxblood/30 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 start-[-8rem] size-[26rem] rounded-full bg-teal/25 blur-[120px]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <p data-hero-fade className="eyebrow text-brass">
            {dict.hero.eyebrow}
          </p>

          <h1 className={cn("mt-6", locale === "en" ? "text-[clamp(2.2rem,4.2vw,3.5rem)]" : "text-[clamp(2.8rem,6.4vw,5rem)]")}>
            {dict.hero.lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.12em]">
                <span data-hero-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-7 max-w-md text-base leading-loose text-sand-dim">
            {dict.hero.intro}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/menu">{dict.ui.seeMenu}</Button>
            <Button href="/visit" variant="outline">
              {dict.ui.findUs}
            </Button>
          </div>

          <p data-hero-fade className="mt-10 border-t border-sand/12 pt-5 text-sm text-sand-dim">
            <span className="text-brass">◆</span> {dict.hero.openToday} · {dict.brand.tagline}
          </p>
        </div>

        <div className="relative">
          <div data-hero-photo className="relative aspect-4/5 overflow-hidden rounded-[1.5rem] brass-frame">
            <Image
              src="/images/hero.jpg"
              alt={dict.gallery.shots[0].alt}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
          </div>

          <div data-hero-stamp className="absolute -top-6 start-[-0.5rem]">
            <Stamp {...dict.hero.stamp} />
          </div>

          <p className="absolute bottom-4 end-5 font-display text-lg text-sand/70">{dict.hero.photoNote}</p>
        </div>
      </Container>
    </section>
  );
}
