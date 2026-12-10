# ATELIER

Website for **ATELIER**, an architecture and interior design studio.

> **Fictional portfolio concept.** ATELIER, its projects, clients, locations and
> contact details are invented for a web development portfolio. Photography is
> from Unsplash (see [Photography](#photography)).

## Stack

- [Next.js 16](https://nextjs.org) — App Router, Turbopack, Cache Components
- React 19 + TypeScript (strict)
- Tailwind CSS v4 (CSS-first tokens in `src/app/globals.css`)
- [Lucide React](https://lucide.dev) for icons
- ESLint (flat config, `eslint-config-next`)
- Deployed on [Vercel](https://vercel.com)

No database, CMS or backend: content is typed TypeScript data and every route
is prerendered at build time.

## Getting started

Requires Node.js 20.9 or newer (see `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

## Scripts

| Script              | Purpose                            |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Production build                   |
| `npm run start`     | Serve the production build         |
| `npm run lint`      | Run ESLint                         |
| `npm run typecheck` | Generate route types and run `tsc` |

## Routes

| Route              | Description                                                                 |
| ------------------ | --------------------------------------------------------------------------- |
| `/`                | Hero, studio introduction, featured projects, philosophy, services, CTA     |
| `/projects`        | Editorial portfolio grid with category filters (`?category=residential`)    |
| `/projects/[slug]` | Case study: summary, key facts, context, numbered plates, next/previous, related |
| `/studio`          | Studio introduction, philosophy, approach and methodology                   |
| `/services`        | Five services with scope, CTAs and links to related projects                |
| `/contact`         | Demonstration enquiry form with client-side validation (`?service=` preset) |
| `/sitemap.xml`     | All pages and project pages                                                 |
| `/robots.txt`      | Allows all, references the sitemap                                          |

## Project structure

```
src/
  app/                  Routes, layouts, metadata, error / not-found states
  assets/images/        Bundled, pre-compressed photography (static imports)
  components/
    layout/             Header + mobile menu, footer, logo, page transition
    home/               Home page sections and the shared contact CTA
    projects/           Project card, editorial grid, filters, gallery
    contact/            Contact form and validation rules
    ui/                 Primitives: container, reveal, arrow link, images…
  config/site.ts        Site identity, author credit, navigation, demo contact details
  content/              Typed content: projects, services, studio, images
  lib/                  Helpers (`cn`)
  types/content.ts      Content types (Project, Service, GalleryRow…)
```

To add a project, add its images under `src/assets/images/projects/<slug>/`
and an entry in `src/content/projects.ts`; the grid, filters, detail page,
related projects and sitemap pick it up automatically.

## Implementation notes

- **Images** are imported statically so `next/image` knows their dimensions and
  generates blur placeholders; source files are resized to max 2000px and
  compressed (~250 KB average). No runtime dependency on an external image host.
- **Filters** store the selected category in the URL, so filtered views can be
  shared and survive reloads. The filter view renders inside `<Suspense>` with
  a server-rendered fallback showing every project.
- **Motion** is restrained: scroll reveals (CSS-driven, only when JavaScript is
  available), a slow hero zoom, and React `<ViewTransition>` cross-fades plus a
  shared-image morph from project card to project page. All motion is disabled
  under `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic landmarks, visible focus styles,
  `aria-current` navigation, a focus-trapped mobile menu with Escape support,
  `aria-pressed` filters with a live result count, and an accessible form
  error summary with per-field `aria-invalid` / `aria-describedby`.
- **Contact form** validates in the browser only. It is not connected to an
  email service or backend, and the success state says so explicitly.
- **`partialPrefetching` is disabled** in `next.config.ts`: every page is fully
  static, so full per-link prefetching gives instant navigation, keeps the
  shared-element transition intact and lets unknown project slugs return a
  real 404 status.

## Design tokens

Colours, fonts and fluid type sizes are Tailwind v4 theme tokens in
`src/app/globals.css`: `canvas` (warm ivory), `surface`, `sand`, `ink`
(charcoal), `muted`, `line`, `bronze`, `bronze-deep`, `bronze-light` (accents
on dark sections), `clay`; `font-serif` (Cormorant Garamond) and `font-sans`
(Geist); `text-display-*`, `eyebrow`, `figures` (tabular numerals) and
`shadow-plate` utilities. Bronze tones are tuned for WCAG AA contrast at small
sizes on both light and dark backgrounds.

## Image framing

`EditorialImage` (`src/components/ui/editorial-image.tsx`) mounts every
photograph as an editorial plate rather than placing it bare on the page. The
treatment is chosen per context:

| `frame`    | Treatment                                                        | Used for                                         |
| ---------- | ---------------------------------------------------------------- | ------------------------------------------------ |
| `lift`     | Crisp edge + warm, layered `shadow-plate`                        | Lead photographs, case-study covers and plates   |
| `mat`      | Passe-partout on `paper`, fine border, weighted bottom, `shadow-mat` | Lead photographs, alternating with `lift`    |
| `outline`  | Fine contour + hairline frame offset behind (drawing registration) | Secondary images, related work, thumbnails     |
| `hairline` | Fine contour only                                                | Fallback for tiny images                         |
| `none`     | Bare image                                                       | Full-bleed compositions (home hero)              |

- `backdrop` (`left` / `right`) adds a tinted plane offset behind the image.
  It is shown at every breakpoint and its offset never exceeds the page
  gutter (16px → 24px → 32px → 48px), so it cannot cause horizontal overflow.
  Text placed under a backdrop gets extra clearance; captions always paint
  above planes.
- `matTone`, `backdropTone` and `focus` (object-position crop) fine-tune it.

Project galleries number every image as a figure (the cover is Fig. 01).

## Environment variables

| Variable               | Required | Description                                                                  |
| ---------------------- | -------- | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No       | Canonical URL. Falls back to Vercel's production URL, then `localhost:3000`. |

## Deployment (Vercel)

Import the GitHub repository in Vercel; the Next.js preset is detected
automatically and no `vercel.json` is needed. Set `NEXT_PUBLIC_SITE_URL` once a
custom domain is attached so canonical URLs and Open Graph images use it.

## Photography

All photographs are from [Unsplash](https://unsplash.com) and used under the
[Unsplash License](https://unsplash.com/license). They are bundled locally;
the original sources are:

| File (`src/assets/images/…`) | Source |
| --- | --- |
| `home/hero.jpg` | `https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b` |
| `projects/dockside-loft/01.jpg` | `https://images.unsplash.com/photo-1505873242700-f289a29e1e0f` |
| `projects/dockside-loft/02.jpg` | `https://images.unsplash.com/photo-1517581177682-a085bb7ffb15` |
| `projects/dockside-loft/03.jpg` | `https://images.unsplash.com/photo-1600508774634-4e11d34730e2` |
| `projects/dockside-loft/04.jpg` | `https://images.unsplash.com/photo-1630699144867-37acec97df5a` |
| `projects/dockside-loft/05.jpg` | `https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea` |
| `projects/eucalypt-house/01.jpg` | `https://images.unsplash.com/photo-1600585154340-be6161a56a0c` |
| `projects/eucalypt-house/02.jpg` | `https://images.unsplash.com/photo-1600607688969-a5bfcd646154` |
| `projects/eucalypt-house/03.jpg` | `https://images.unsplash.com/photo-1604014237800-1c9102c219da` |
| `projects/eucalypt-house/04.jpg` | `https://images.unsplash.com/photo-1600585152915-d208bec867a1` |
| `projects/eucalypt-house/05.jpg` | `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c` |
| `projects/foundry-workplace/01.jpg` | `https://images.unsplash.com/photo-1497366811353-6870744d04b2` |
| `projects/foundry-workplace/02.jpg` | `https://images.unsplash.com/photo-1497366216548-37526070297c` |
| `projects/foundry-workplace/03.jpg` | `https://images.unsplash.com/photo-1524758631624-e2822e304c36` |
| `projects/foundry-workplace/04.jpg` | `https://images.unsplash.com/photo-1517502884422-41eaead166d4` |
| `projects/hotel-alba/01.jpg` | `https://images.unsplash.com/photo-1551882547-ff40c63fe5fa` |
| `projects/hotel-alba/02.jpg` | `https://images.unsplash.com/photo-1524230572899-a752b3835840` |
| `projects/hotel-alba/03.jpg` | `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4` |
| `projects/hotel-alba/04.jpg` | `https://images.unsplash.com/photo-1503174971373-b1f69850bded` |
| `projects/lantern-house/01.jpg` | `https://images.unsplash.com/photo-1600585153490-76fb20a32601` |
| `projects/lantern-house/02.jpg` | `https://images.unsplash.com/photo-1600585154363-67eb9e2e2099` |
| `projects/lantern-house/03.jpg` | `https://images.unsplash.com/photo-1600607687920-4e2a09cf159d` |
| `projects/lantern-house/04.jpg` | `https://images.unsplash.com/photo-1600607686527-6fb886090705` |
| `projects/maison-ardoise/01.jpg` | `https://images.unsplash.com/photo-1617104678098-de229db51175` |
| `projects/maison-ardoise/02.jpg` | `https://images.unsplash.com/photo-1583847268964-b28dc8f51f92` |
| `projects/maison-ardoise/03.jpg` | `https://images.unsplash.com/photo-1513694203232-719a280e022f` |
| `projects/maison-ardoise/04.jpg` | `https://images.unsplash.com/photo-1600566752355-35792bedcfea` |
| `projects/maison-ardoise/05.jpg` | `https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6` |
| `projects/ridge-pavilion/01.jpg` | `https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf` |
| `projects/ridge-pavilion/02.jpg` | `https://images.unsplash.com/photo-1544984243-ec57ea16fe25` |
| `projects/ridge-pavilion/03.jpg` | `https://images.unsplash.com/photo-1600210492493-0946911123ea` |
| `projects/ridge-pavilion/04.jpg` | `https://images.unsplash.com/photo-1600573472550-8090b5e0745e` |
| `projects/villa-calcare/01.jpg` | `https://images.unsplash.com/photo-1613977257363-707ba9348227` |
| `projects/villa-calcare/02.jpg` | `https://images.unsplash.com/photo-1613490493576-7fde63acd811` |
| `projects/villa-calcare/03.jpg` | `https://images.unsplash.com/photo-1523217582562-09d0def993a6` |
| `projects/villa-calcare/04.jpg` | `https://images.unsplash.com/photo-1600566753151-384129cf4e3e` |
| `projects/villa-calcare/05.jpg` | `https://images.unsplash.com/photo-1604709177225-055f99402ea3` |
| `services/architecture.jpg` | `https://images.unsplash.com/photo-1600573472592-401b489a3cdc` |
| `services/commercial.jpg` | `https://images.unsplash.com/photo-1574958269340-fa927503f3dd` |
| `services/residential.jpg` | `https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3` |
| `studio/brick.jpg` | `https://images.unsplash.com/photo-1448630360428-65456885c650` |
| `studio/drawing.jpg` | `https://images.unsplash.com/photo-1503387762-592deb58ef4e` |
| `studio/facade-metal.jpg` | `https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a` |
| `studio/facade-terracotta.jpg` | `https://images.unsplash.com/photo-1486718448742-163732cd1544` |
| `studio/facade-white.jpg` | `https://images.unsplash.com/photo-1479839672679-a46483c0e7c8` |
| `studio/glass.jpg` | `https://images.unsplash.com/photo-1496307653780-42ee777d4833` |
| `studio/night-facade.jpg` | `https://images.unsplash.com/photo-1600585154526-990dced4db0d` |
| `studio/plans.jpg` | `https://images.unsplash.com/photo-1478860409698-8707f313ee8b` |
| `studio/site.jpg` | `https://images.unsplash.com/photo-1541888946425-d81bb19240f5` |
| `studio/spiral.jpg` | `https://images.unsplash.com/photo-1527576539890-dfa815648363` |
