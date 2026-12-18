/* The shape of the site's content. Both ar.ts and en.ts must match this. */

export type Locale = "ar" | "en";

export type Dish = {
  name: string;
  desc: string;
  price: number;
  badge?: string;
  /** Small chip shown next to the name, e.g. "حار" or "نباتي". */
  tag?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  note: string;
  dishes: Dish[];
};

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  ratio?: "portrait" | "square" | "landscape";
};

export type Dict = {
  /** Shown in the browser tab. */
  meta: { title: string; description: string };
  brand: { name: string; latin: string; since: string; tagline: string };
  nav: { home: string; menu: string; story: string; gallery: string; visit: string };
  ui: {
    /** Label of the button that switches language. */
    switchTo: string;
    seeMenu: string;
    findUs: string;
    book: string;
    openMaps: string;
    call: string;
    seeAll: string;
    all: string;
    menu: string;
    hours: string;
    address: string;
    phone: string;
    email: string;
    backHome: string;
  };
  hero: {
    eyebrow: string;
    lines: string[];
    intro: string;
    openToday: string;
    stamp: { top: string; mid: string; bottom: string };
    photoNote: string;
  };
  marquee: string[];
  intro: {
    label: string;
    title: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  signatures: { label: string; title: string; intro: string; items: Dish[] };
  menu: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: MenuSection[];
    notes: { title: string; items: string[] };
  };
  story: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    quote: string;
    quoteBy: string;
    values: { title: string; text: string }[];
  };
  gallery: { eyebrow: string; title: string; intro: string; shots: Shot[] };
  visit: {
    eyebrow: string;
    title: string;
    intro: string;
    addressLines: string[];
    hours: { days: string; time: string }[];
    phone: string;
    email: string;
    note: string;
    mapTitle: string;
    mapCta: string;
  };
  footer: { note: string; madeBy: string };
};
