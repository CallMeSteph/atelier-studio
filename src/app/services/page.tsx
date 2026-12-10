import type { Metadata } from "next";
import { Check } from "lucide-react";

import { ContactCta } from "@/components/home/contact-cta";
import { PageTransition } from "@/components/layout/page-transition";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { categoryToParam } from "@/content/projects";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architecture, interior design, residential and commercial spaces, renovation and spatial consulting — the services offered by ATELIER (fictional portfolio concept).",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — ATELIER",
    url: "/services",
    images: [{ url: services[0].image.src.src, alt: services[0].image.alt }],
  },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageIntro
        label="Services"
        title={
          <>
            What we <em>do</em>
          </>
        }
        intro={
          <p>
            We lead projects from first conversation to completed building, or join where we
            are most useful. Whatever the scope, the same principals stay involved throughout.
          </p>
        }
        aside={
          <nav aria-label="Services on this page">
            <ol className="border-t border-line">
              {services.map((service) => (
                <li key={service.slug} className="border-b border-line">
                  <a
                    href={`#${service.slug}`}
                    className="flex items-baseline gap-4 py-3 text-sm transition-colors hover:text-bronze-deep"
                  >
                    <span className="eyebrow text-bronze">{service.index}</span>
                    {service.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <div className="border-t border-line">
        {services.map((service, index) => {
          const reversed = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="scroll-mt-24 border-b border-line py-20 lg:py-32"
            >
              <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
                <Reveal
                  className={cn(
                    "lg:col-span-6",
                    reversed ? "lg:col-start-7 lg:row-start-1" : "lg:col-start-1",
                  )}
                >
                  <EditorialImage
                    image={service.image}
                    aspectClassName={index % 3 === 1 ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]"}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    priority={index === 0}
                    frame={index % 3 === 1 ? "mat" : "hairline"}
                    backdrop={index % 3 === 1 ? undefined : reversed ? "right" : "left"}
                  />
                </Reveal>

                <Reveal
                  delay={120}
                  className={cn(
                    "flex flex-col lg:col-span-5",
                    reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8",
                  )}
                >
                  <p className="eyebrow text-muted">
                    <span className="text-bronze">{service.index}</span> — Service
                  </p>
                  <h2
                    id={`${service.slug}-title`}
                    className="text-display-md mt-6 font-serif font-light"
                  >
                    {service.title}
                  </h2>
                  <p className="mt-6 font-serif text-xl leading-snug text-ink-soft italic">
                    {service.summary}
                  </p>
                  <p className="mt-6 leading-relaxed text-muted">{service.description}</p>

                  <h3 className="eyebrow mt-10 text-ink">Typical scope</h3>
                  <ul className="mt-4 border-t border-line">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-b border-line py-3 text-sm"
                      >
                        <Check aria-hidden strokeWidth={1.25} className="size-4 text-bronze" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
                    <ArrowLink
                      href={`/contact?service=${service.slug}`}
                      variant="solid"
                      icon="up-right"
                    >
                      <span>
                        Discuss {service.title.toLowerCase().startsWith("renovation") ? "a renovation" : "this service"}
                        <span className="sr-only">: {service.title}</span>
                      </span>
                    </ArrowLink>
                    {service.relatedCategory && (
                      <ArrowLink
                        href={`/projects?category=${categoryToParam(service.relatedCategory)}`}
                        className="self-center"
                      >
                        Related projects
                      </ArrowLink>
                    )}
                  </div>
                </Reveal>
              </Container>
            </section>
          );
        })}
      </div>

      <ContactCta title="Not sure where to begin? Let’s talk it through." />
    </PageTransition>
  );
}
