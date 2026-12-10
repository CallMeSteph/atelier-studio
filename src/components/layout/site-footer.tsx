import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { demoContact, mainNav, siteConfig } from "@/config/site";
import { services } from "@/content/services";

const linkClass =
  "text-canvas/80 underline-offset-4 transition-colors hover:text-canvas hover:underline";

export function SiteFooter() {
  const { author } = siteConfig;

  return (
    <footer className="bg-ink text-canvas">
      <Container className="pt-20 pb-10 lg:pt-28">
        {/* Studio statement */}
        <div className="border-b border-canvas/15 pb-16 lg:pb-20">
          <div>
            <Logo className="text-2xl" />
            <p className="mt-8 max-w-md font-serif text-3xl leading-snug font-light text-canvas/90 sm:text-4xl">
              Architecture and interiors shaped by place, material and time.
            </p>
          </div>
        </div>

        <div className="grid gap-12 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <nav aria-labelledby="footer-nav" className="lg:col-span-3">
            <h2 id="footer-nav" className="eyebrow text-canvas/55">
              Navigate
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services" className="lg:col-span-4">
            <h2 id="footer-services" className="eyebrow text-canvas/55">
              Services
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Fictional studio details — visibly marked as demonstration data. */}
          <div className="border border-dashed border-canvas/25 p-6 sm:col-span-2 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="eyebrow text-canvas/55">Studio details</h2>
              <span className="eyebrow border border-bronze-light/60 px-2 py-0.5 text-[0.625rem] text-bronze-light">
                Fictional · demo data
              </span>
            </div>
            <address className="mt-6 grid gap-4 text-sm text-canvas/80 not-italic sm:grid-cols-2">
              <p>
                {demoContact.addressLines[0]}
                <br />
                {demoContact.addressLines[1]}
              </p>
              <p>
                {demoContact.email}
                <br />
                {demoContact.phone}
              </p>
            </address>
            <p className="mt-6 text-xs leading-relaxed text-canvas/55">
              Reserved example values — they do not reach a real studio.
            </p>
          </div>
        </div>

        {/* Real authorship — kept apart from the fictional studio data. */}
        <div className="mt-16 grid gap-6 border-t border-canvas/15 pt-8 text-xs leading-relaxed text-canvas/60 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow text-canvas/55">Portfolio project</p>
            <p className="mt-3 text-sm text-canvas/85">
              {author.url ? (
                <a href={author.url} className={linkClass} rel="author">
                  {author.name}
                </a>
              ) : (
                author.name
              )}
              <span className="text-canvas/55"> — {author.role}</span>
            </p>
          </div>
          <p className="max-w-2xl lg:col-span-6">
            <span className="mr-2 inline-block border border-canvas/30 px-2 py-0.5 tracking-[0.18em] uppercase">
              Fictional concept
            </span>
            {siteConfig.disclaimer} Photography via{" "}
            <a
              href="https://unsplash.com"
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              Unsplash
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <p className="lg:col-span-2 lg:text-right">© ATELIER concept</p>
        </div>
      </Container>
    </footer>
  );
}
