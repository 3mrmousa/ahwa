"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale } from "@/components/site/LocaleProvider";
import { money } from "@/lib/i18n";

const photos = [
  { src: "/images/turkish.jpg", alt: "A copper pot and a cup of Turkish coffee" },
  { src: "/images/mint.jpg", alt: "Mint tea being poured into a glass" },
  { src: "/images/baklava.jpg", alt: "A plate of sweet pastries" },
];

export function Signatures() {
  const { dict, locale } = useLocale();

  return (
    <section className="bg-coal py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel>{dict.signatures.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 max-w-lg text-[clamp(1.9rem,3.8vw,3rem)]">{dict.signatures.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-loose text-sand-dim">{dict.signatures.intro}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dict.signatures.items.map((item, i) => (
            <Reveal key={item.name} kind="scale" delay={i * 0.08}>
              <article className="group h-full overflow-hidden rounded-card border border-sand/10 bg-ink">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={photos[i].src}
                    alt={photos[i].alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.badge ? (
                    <span className="absolute top-4 start-4 rounded-full bg-ink/85 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-brass backdrop-blur-sm">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl">{item.name}</h3>
                    <span className="shrink-0 font-display text-lg tabular-nums text-brass">
                      {money(item.price, locale)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-sand-dim">{item.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
