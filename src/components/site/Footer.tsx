"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/components/site/LocaleProvider";

export function Footer() {
  const { dict } = useLocale();
  const links = [
    { label: dict.nav.home, href: "/" },
    { label: dict.nav.menu, href: "/menu" },
    { label: dict.nav.story, href: "/story" },
    { label: dict.nav.gallery, href: "/gallery" },
    { label: dict.nav.visit, href: "/visit" },
  ];

  return (
    <footer className="mt-24 border-t border-sand/10 bg-coal">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl leading-none text-brass">{dict.brand.name}</p>
          <p className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] text-sand-dim">{dict.brand.latin}</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-dim">{dict.meta.description}</p>
        </div>

        <div>
          <p className="eyebrow text-sand/40">{dict.ui.address}</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-sand-dim">
            {dict.visit.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <a href={`tel:${dict.visit.phone.replace(/\s/g, "")}`} className="block hover:text-sand" dir="ltr">
              {dict.visit.phone}
            </a>
            <a href={`mailto:${dict.visit.email}`} className="block hover:text-sand">
              {dict.visit.email}
            </a>
          </address>
        </div>

        <div>
          <p className="eyebrow text-sand/40">{dict.ui.menu}</p>
          <ul className="mt-4 space-y-2 text-sm text-sand-dim">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-sand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="https://instagram.com"
            className="mt-6 inline-flex items-center gap-1 text-sm text-sand-dim hover:text-sand"
          >
            Instagram <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-sand/10 py-6 text-xs text-sand/40 sm:flex-row sm:items-center sm:justify-between">
        <p>{dict.footer.note}</p>
        <p>
          {dict.footer.madeBy} <span className="text-sand">Amr Mousa</span>
        </p>
      </Container>
    </footer>
  );
}
