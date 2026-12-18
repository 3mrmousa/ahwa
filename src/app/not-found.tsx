"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/components/site/LocaleProvider";

export default function NotFound() {
  const { dict } = useLocale();

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow text-brass">404</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.4rem)]">{dict.ui.backHome}</h1>
      <Link href="/" className="mt-8 rounded-full bg-brass px-6 py-3 text-sm font-semibold text-ink hover:bg-sand">
        {dict.nav.home}
      </Link>
    </Container>
  );
}
