"use client";

import { money } from "@/lib/i18n";
import { useLocale } from "@/components/site/LocaleProvider";
import type { Dish } from "@/content/types";

/** One line of the menu: name, dotted leader, price. */
export function DishRow({ dish }: { dish: Dish }) {
  const { locale } = useLocale();

  return (
    <li className="group py-4">
      <div className="flex items-baseline gap-3">
        <h3 className="min-w-0 font-display text-xl text-sand transition-colors group-hover:text-brass">{dish.name}</h3>
        {dish.tag ? (
          <span className="shrink-0 rounded-full border border-brass/40 px-2 py-px text-[0.6rem] font-semibold uppercase tracking-wider text-brass">
            {dish.tag}
          </span>
        ) : null}
        <span aria-hidden className="leader mx-1 flex-1 translate-y-[-4px]" />
        <span className="shrink-0 whitespace-nowrap font-display text-lg tabular-nums text-brass">
          {money(dish.price, locale)}
        </span>
      </div>
      <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-sand-dim">{dish.desc}</p>
    </li>
  );
}
