"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DishRow } from "@/components/ui/DishRow";
import { useLocale } from "@/components/site/LocaleProvider";

export default function MenuPage() {
  const { dict } = useLocale();

  return (
    <>
      <PageHeader eyebrow={dict.menu.eyebrow} title={dict.menu.title} intro={dict.menu.intro} />

      <Container className="pb-16">
        <Accordion.Root
          type="multiple"
          defaultValue={dict.menu.sections.map((s) => s.id)}
          className="border-t border-sand/12"
        >
          {dict.menu.sections.map((section) => (
            <Accordion.Item key={section.id} value={section.id} id={section.id} className="scroll-mt-28 border-b border-sand/12">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-7 text-start">
                  <span className="font-display text-[clamp(1.6rem,3vw,2.4rem)] text-sand transition-colors group-hover:text-brass">
                    {section.title}
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="hidden text-xs text-sand/40 sm:block">{section.dishes.length}</span>
                    <Plus className="size-5 shrink-0 text-brass transition-transform duration-300 group-data-[state=open]:rotate-45" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-none">
                <div className="grid gap-8 pb-10 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
                  <p className="max-w-xs text-sm leading-loose text-sand-dim">{section.note}</p>
                  <ul className="divide-y divide-sand/10">
                    {section.dishes.map((dish) => (
                      <DishRow key={dish.name} dish={dish} />
                    ))}
                  </ul>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        <Reveal>
          <div className="mt-12 rounded-card border border-sand/12 bg-coal p-8 sm:p-10">
            <h2 className="text-2xl">{dict.menu.notes.title}</h2>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-sand-dim">
              {dict.menu.notes.items.map((note) => (
                <li key={note} className="flex gap-3">
                  <span aria-hidden className="text-brass">
                    ◆
                  </span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
