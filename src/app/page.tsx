import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";

/**
 * Temporary placeholder confirming the foundation (fonts, tokens, icons)
 * renders correctly. Replaced during the full implementation.
 */
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-xs tracking-[0.4em] text-muted uppercase">
        Architecture &amp; Interiors
      </p>
      <h1 className="font-serif text-6xl font-light tracking-[0.2em] sm:text-8xl">
        {siteConfig.name}
      </h1>
      <p className="inline-flex items-center gap-2 text-sm text-muted">
        Studio website in progress
        <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
      </p>
    </main>
  );
}
