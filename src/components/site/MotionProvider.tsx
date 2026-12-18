"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLocale } from "@/components/site/LocaleProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Smooth scrolling plus the scroll reveals used by [data-reveal] blocks.
 * It re-runs when the page or the language changes, so switching to English
 * animates the new copy in rather than leaving it hidden.
 */
export function MotionProvider() {
  const pathname = usePathname();
  const { locale } = useLocale();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set("[data-reveal]", { opacity: 1, clearProps: "clipPath,transform" });
        return;
      }

      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal ?? "up";
        const delay = Number(el.dataset.delay ?? 0);

        if (kind === "mask") gsap.set(el, { opacity: 1 });

        const from =
          kind === "mask"
            ? { clipPath: "inset(0 0 100% 0)", opacity: 1 }
            : kind === "scale"
              ? { scale: 1.12, opacity: 0 }
              : kind === "fade"
                ? { opacity: 0 }
                : { y: 30, opacity: 0 };

        const to =
          kind === "mask"
            ? { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" }
            : kind === "scale"
              ? { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" }
              : { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" };

        gsap.fromTo(el, from, {
          ...to,
          delay,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { dependencies: [pathname, locale] },
  );

  return null;
}
