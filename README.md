# أهوة · Ahwa

A bilingual (Arabic first, English second) website template for a downtown Cairo coffee house. Dark, brass and oxblood, big Arabic display type, a real RTL layout and a one-click language switch.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (`@gsap/react`), **Lenis**, **Radix UI** (accordion), **Embla** carousel and **lucide-react** icons.

- **Live demo:** _filled in after the first deploy_
- **Pages:** الرئيسية · المنيو · الحكاية · الصور · زورونا
- **License:** MIT (see `LICENSE`)

The coffee house, its menu, prices and address are invented. No real business is represented.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

Node 20 or newer.

---

## Two languages, one site

The site opens in Arabic. The button in the header switches to English and back; the choice is remembered in the browser.

- `src/content/ar.ts` — every Arabic word, price and photo caption
- `src/content/en.ts` — the same, in English
- `src/content/types.ts` — the shape both files must match. If you add a field to one language, TypeScript will tell you it is missing in the other.

The switch sets `<html lang>` and `<html dir>` and swaps the font pairing:

| | Arabic | English |
| --- | --- | --- |
| Display | Lalezar | Space Grotesk |
| Body | IBM Plex Sans Arabic | Space Grotesk |

Both pairings live in `src/app/globals.css`, in the `@theme` block and the `html[lang="en"]` rule under it.

---

## Where to change things

| What you want to change | File |
| --- | --- |
| Name, tagline, address, phone, hours, all page copy | `src/content/ar.ts` and `src/content/en.ts` |
| The menu: sections, dishes, prices, tags | the `menu.sections` array in both content files |
| Gallery photos and captions | the `gallery.shots` array in both content files |
| The photos themselves | `public/images/` |
| Colours, fonts, texture | `src/app/globals.css` |
| Page structure | `src/app/*/page.tsx` |

### A dish

```ts
{
  name: "قهوة تركي",
  desc: "سادة أو مظبوط أو زيادة، على الرمل.",
  price: 25,          // number only, the currency is added by lib/i18n.ts
  badge: "الأشهر",    // optional: the pill on the homepage card
  tag: "جديد"         // optional: the small chip next to the name
}
```

Add a dish by adding an object to `dishes`. Add a whole section by adding an object to `menu.sections`; the menu page builds its accordion from that array, and the homepage teaser reads the first two sections.

### The colours

```css
/* src/app/globals.css */
@theme {
  --color-ink: #100d0b;      /* page background */
  --color-coal: #1a1613;     /* cards, footer */
  --color-sand: #efe3cb;     /* text */
  --color-sand-dim: #b7a98f; /* secondary text */
  --color-brass: #c9a24b;    /* accents, prices, buttons */
  --color-oxblood: #7a2e2e;  /* the red glow behind the hero */
}
```

Six values re-skin the whole site.

---

## How the code is organised

```
src/
  app/
    layout.tsx            fonts, provider, header, footer
    page.tsx              home
    menu/ story/ gallery/ visit/
    globals.css           the design system
  components/
    ui/                   Container, Button, Reveal, SectionLabel, Stamp,
                          DishRow, Marquee, PageHeader
    site/                 LocaleProvider, MotionProvider, Header, Footer
    home/                 the home page sections, one file each
  content/                ar.ts, en.ts, types.ts  ← edit these
  lib/                    i18n.ts (dictionaries, dir, money), cn.ts
```

### How the language switch works

`components/site/LocaleProvider.tsx` holds the current locale in React context, keeps `<html lang/dir>` in sync, and swaps `document.title`. `useLocale()` returns `{ locale, dict, dir, toggle }`, so any component reads copy from `dict` instead of hard-coding strings.

The server renders Arabic, so the first paint is always Arabic; a visitor who picked English gets it swapped in after mount.

### Motion

`components/site/MotionProvider.tsx` starts Lenis and animates every `[data-reveal]` block. It re-runs when the language changes, so new copy animates in instead of staying hidden. `prefers-reduced-motion` is respected.

```tsx
<Reveal kind="mask" delay={0.1}>…</Reveal>   // up | mask | scale | fade
```

---

## Deploy

```bash
npx vercel --prod
```

No environment variables, no backend, no database.
