import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { demoContact, mainNav, siteConfig } from "@/config/site";
import { services } from "@/content/services";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-canvas">
      <Container className="pt-20 pb-10 lg:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="text-2xl" />
            <p className="mt-8 max-w-sm font-serif text-2xl leading-snug font-light text-canvas/85 sm:text-3xl">
              Architecture and interiors shaped by place, material and time.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="eyebrow text-canvas/50">Navigate</h2>
              <ul className="mt-6 space-y-3 text-sm">
                <li>
                  <Link href="/" className="text-canvas/80 transition-colors hover:text-canvas">
                    Home
                  </Link>
                </li>
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-canvas/80 transition-colors hover:text-canvas"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-canvas/50">Services</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services#${service.slug}`}
                      className="text-canvas/80 transition-colors hover:text-canvas"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-canvas/50">Studio (demo)</h2>
              <address className="mt-6 space-y-3 text-sm text-canvas/80 not-italic">
                <p>
                  {demoContact.addressLines[0]}
                  <br />
                  {demoContact.addressLines[1]}
                </p>
                <p>{demoContact.email}</p>
                <p>{demoContact.phone}</p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-canvas/15 pt-8 text-xs leading-relaxed text-canvas/55 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-2xl">
            <span className="mr-2 inline-block border border-canvas/30 px-2 py-0.5 tracking-[0.18em] uppercase">
              Fictional concept
            </span>
            {siteConfig.disclaimer} Photography via Unsplash.
          </p>
          <p className="shrink-0">© ATELIER — Portfolio concept</p>
        </div>
      </Container>
    </footer>
  );
}
