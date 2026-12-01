/**
 * Central site configuration. Content and navigation for the full build
 * should be read from here (or from `src/content`) rather than hard-coded
 * in components.
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // Provided automatically by Vercel on every deployment.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "ATELIER",
  title: "ATELIER — Architecture & Interior Design Studio",
  description:
    "ATELIER is an architecture and interior design studio crafting considered spaces with clarity, material honesty and lasting quality.",
  url: resolveSiteUrl(),
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
