# ATELIER

Website for ATELIER, an architecture and interior design studio.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19 + TypeScript (strict)
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- [Lucide React](https://lucide.dev) for icons
- ESLint (flat config, `eslint-config-next`)
- Deployed on [Vercel](https://vercel.com)

## Getting started

Requires Node.js 20.9 or newer (see `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script              | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the dev server                     |
| `npm run build`     | Production build                         |
| `npm run start`     | Serve the production build               |
| `npm run lint`      | Run ESLint                               |
| `npm run typecheck` | Generate route types and run `tsc`       |

## Project structure

```
src/
  app/                 Routes, root layout, global styles, metadata routes
  components/
    layout/            Header, footer, navigation, page shells
    sections/          Page sections (hero, projects, services, …)
    ui/                Reusable primitives (buttons, links, headings, …)
  config/site.ts       Site name, description, URL and other global config
  lib/                 Framework-agnostic helpers (e.g. `cn`)
  types/               Shared TypeScript types
public/                Static assets (images, icons, fonts)
```

## Design tokens

Colours and fonts are defined as Tailwind v4 theme tokens in
`src/app/globals.css` (`bg-canvas`, `text-ink`, `text-muted`, `border-line`,
`text-accent`, `font-serif`, `font-sans`). Fonts are loaded with `next/font`
in `src/app/layout.tsx`.

## Environment variables

| Variable               | Required | Description                                                                 |
| ---------------------- | -------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No       | Canonical URL. Falls back to Vercel's production URL, then `localhost:3000`. |

## Deployment (Vercel)

Import the GitHub repository in Vercel. The framework preset (Next.js), build
command and output directory are detected automatically; no `vercel.json` is
needed. Set `NEXT_PUBLIC_SITE_URL` once a custom domain is attached.
