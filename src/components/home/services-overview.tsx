import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="bg-ink py-24 text-canvas lg:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="[&_.text-bronze]:text-bronze-light [&_.text-muted]:text-canvas/60">
              <SectionHeading
                id="services-title"
                index="04"
                label="Services"
                title="From first sketch to final detail."
              />
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="leading-relaxed text-canvas/70">
              Five disciplines, one studio. We can lead an entire project or join at the stage
              where we are most useful — always with the same care for detail.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-canvas/20 lg:mt-24">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={index * 60} className="border-b border-canvas/20">
              <Link
                href={`/services#${service.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-6 gap-y-2 py-8 transition-colors duration-500 hover:text-sand md:grid-cols-12 md:gap-x-8 lg:py-10"
              >
                <span className="eyebrow figures text-bronze-light md:col-span-1">{service.index}</span>
                <span className="font-serif text-3xl font-light transition-transform duration-700 ease-atelier group-hover:translate-x-2 md:col-span-5 lg:text-5xl">
                  {service.title}
                </span>
                <span className="col-span-3 col-start-2 row-start-2 max-w-md text-sm leading-relaxed text-canvas/60 md:col-span-5 md:col-start-auto md:row-start-auto">
                  {service.summary}
                </span>
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1}
                  className="col-start-3 row-start-1 size-6 self-center justify-self-end transition-transform duration-500 ease-atelier group-hover:translate-x-1 group-hover:-translate-y-1 md:col-span-1 md:col-start-12"
                />
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14">
          <ArrowLink href="/services" className="text-canvas">
            Explore all services
          </ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}
