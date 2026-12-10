/**
 * Central site configuration: identity, navigation and demonstration contact
 * details. ATELIER is a fictional studio created as a portfolio concept.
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
    "ATELIER is a fictional architecture and interior design studio — a portfolio concept exploring considered spaces, material honesty and quiet, lasting design.",
  url: resolveSiteUrl(),
  locale: "en_US",
  /**
   * The person behind this portfolio concept. Kept separate from the
   * fictional studio's demo details. Add a `url` (e.g. a portfolio site) to
   * turn the credit into a link — none is set, so none is invented.
   */
  author: {
    name: "CallMeSteph",
    role: "Concept, art direction, design & development",
    url: undefined as string | undefined,
  },
  disclaimer:
    "ATELIER is a fictional studio created as a web development portfolio concept. All projects, people, locations and contact details are invented for demonstration.",
} as const;

export const mainNav = [
  { label: "Projects", href: "/projects" },
  { label: "Studio", href: "/studio" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Demonstration contact details. They use reserved/fictional values
 * (`.example` domain, 555 number range) and do not reach a real studio.
 */
export const demoContact = {
  email: "studio@atelier.example",
  phone: "+1 (555) 014-2290",
  addressLines: ["14 Rue des Ateliers", "75011 Paris, France"],
  hours: "Monday – Friday, 9:00 – 18:00 CET",
} as const;
