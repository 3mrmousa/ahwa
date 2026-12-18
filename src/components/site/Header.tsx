"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/components/site/LocaleProvider";

export function Header() {
  const pathname = usePathname();
  const { dict, toggle, locale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { label: dict.nav.home, href: "/" },
    { label: dict.nav.menu, href: "/menu" },
    { label: dict.nav.story, href: "/story" },
    { label: dict.nav.gallery, href: "/gallery" },
    { label: dict.nav.visit, href: "/visit" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-500",
        scrolled ? "border-b border-sand/10 bg-ink/92 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="font-display text-3xl leading-none text-brass">{dict.brand.name}</span>
          <span className="text-[0.65rem] uppercase tracking-[0.3em] text-sand-dim">{dict.brand.latin}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm text-sand/65 transition-colors hover:text-sand",
                  active && "text-sand",
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-1.5 start-0 h-px w-full origin-left scale-x-0 bg-brass transition-transform duration-300",
                    active && "scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${dict.ui.switchTo}`}
            className="inline-flex items-center gap-2 rounded-full border border-brass/40 px-4 py-2 text-xs font-semibold text-brass transition-colors hover:bg-brass hover:text-ink"
          >
            <Languages className="size-3.5" />
            {dict.ui.switchTo}
          </button>
          <Link
            href="/visit"
            className="hidden rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sand sm:inline-flex"
          >
            {dict.ui.book}
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-sand/15 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <div
        className={cn(
          "overflow-hidden border-sand/10 bg-ink transition-[max-height] duration-500 md:hidden",
          open ? "max-h-96 border-b" : "max-h-0",
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 font-display text-2xl">
              {item.label}
            </Link>
          ))}
          <p className="px-3 pt-2 text-xs text-sand-dim">
            {dict.brand.tagline} · {locale === "ar" ? "القاهرة" : "Cairo"}
          </p>
        </Container>
      </div>
    </header>
  );
}
