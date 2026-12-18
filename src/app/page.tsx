"use client";

import { Marquee } from "@/components/ui/Marquee";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Signatures } from "@/components/home/Signatures";
import { MenuTeaser } from "@/components/home/MenuTeaser";
import { StoryTeaser } from "@/components/home/StoryTeaser";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { VisitBlock } from "@/components/home/VisitBlock";
import { useLocale } from "@/components/site/LocaleProvider";

export default function HomePage() {
  const { dict } = useLocale();

  return (
    <>
      <Hero />
      <Marquee items={dict.marquee} />
      <Intro />
      <Signatures />
      <MenuTeaser />
      <StoryTeaser />
      <GalleryStrip />
      <VisitBlock />
    </>
  );
}
