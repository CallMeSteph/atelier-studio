import type { Metadata } from "next";

import { ContactCta } from "@/components/home/contact-cta";
import { PageTransition } from "@/components/layout/page-transition";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { images } from "@/content/images";
import { principles, processSteps } from "@/content/studio";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "The ATELIER studio: our philosophy, our approach and how we work with clients from first conversation to completed building (fictional portfolio concept).",
  alternates: { canonical: "/studio" },
  openGraph: {
    title: "Studio — ATELIER",
    url: "/studio",
    images: [{ url: images.studio.drawing.src.src, alt: images.studio.drawing.alt }],
  },
};

const practice = [
  {
    title: "Principal-led",
    text: "Every commission is led personally by one of the studio's principals, from the first meeting to handover.",
  },
  {
    title: "Small by design",
    text: "A compact team of architects, interior designers and model makers, working closely around one table.",
  },
  {
    title: "Made by hand",
    text: "Sketches, physical models and full-size material samples remain central to how we test ideas.",
  },
  {
    title: "Trusted collaborators",
    text: "Long relationships with engineers, landscape architects, lighting designers and craftspeople.",
  },
];

export default function StudioPage() {
  return (
    <PageTransition>
      <PageIntro
        label="The studio"
        title={
          <>
            An atelier for <em>architecture</em> &amp; interiors
          </>
        }
        intro={
          <p>
            ATELIER is an independent practice working across architecture, interior design and
            renovation. We take on a limited number of projects each year so that each one can
            receive the time, attention and care it deserves.
          </p>
        }
        aside={
          <p className="max-w-xs border-l border-bronze pl-4 text-xs leading-relaxed text-muted">
            ATELIER is a fictional studio created as a web development portfolio concept.
          </p>
        }
      />

      {/* Lead image */}
      <Container as="figure">
        <EditorialImage
          image={images.studio.drawing}
          aspectClassName="aspect-[4/3] md:aspect-[21/9]"
          sizes="(min-width: 1600px) 1500px, 100vw"
          imageClassName="object-[center_80%]"
          frame="lift"
          priority
        />
        <figcaption className="mt-4 flex justify-between gap-6 text-xs text-muted">
          <span>Every building begins as a drawing.</span>
          <span className="eyebrow hidden sm:inline">Studio / Process</span>
        </figcaption>
      </Container>

      {/* Introduction */}
      <section aria-labelledby="studio-intro-title" className="py-24 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="studio-intro-title"
              index="01"
              label="Who we are"
              title="Designers of buildings, rooms and the moments between."
            />
          </Reveal>
          <Reveal delay={120} className="space-y-6 leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-20">
            <p>
              We work at every scale — from the arrangement of buildings on a site to the weight
              of a door handle — because the experience of a place depends on all of them at
              once. Architecture and interiors are designed together, by the same team, from the
              very first sketch.
            </p>
            <p>
              Our clients include private families, hoteliers, workplaces and cultural
              organisations. What they share is a desire for spaces of lasting quality, and a
              willingness to take the time to get them right.
            </p>
          </Reveal>
        </Container>

        <Container className="mt-20 lg:mt-28">
          <ul className="grid gap-x-8 gap-y-12 border-t border-ink pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {practice.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 80}>
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="bg-ink py-24 text-canvas lg:py-40">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-canvas/60">
                <span className="text-bronze-light">02</span> — Philosophy
              </p>
              <h2
                id="philosophy-title"
                className="text-display-lg mt-8 font-serif font-light text-balance"
              >
                Calm, precise and <em>rooted in place.</em>
              </h2>
            </Reveal>

            <ol className="mt-16 space-y-10">
              {principles.map((principle, index) => (
                <Reveal
                  as="li"
                  key={principle.title}
                  delay={index * 80}
                  className="grid grid-cols-[3rem_1fr] gap-4 border-t border-canvas/20 pt-6"
                >
                  <span className="eyebrow pt-2 text-bronze-light">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-3xl font-light">{principle.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-canvas/65">
                      {principle.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start sm:gap-6 lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28">
            <Reveal className="col-span-2">
              <EditorialImage
                image={images.studio.glass}
                aspect="4/3"
                frame="mat"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
            <Reveal delay={120}>
              <EditorialImage
                image={images.studio.whiteFacade}
                aspect="3/4"
                frame="outline"
                sizes="(min-width: 1024px) 20vw, 50vw"
              />
            </Reveal>
            <Reveal delay={220} className="mt-12">
              <EditorialImage
                image={images.studio.spiral}
                aspect="3/4"
                frame="outline"
                sizes="(min-width: 1024px) 20vw, 50vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="py-24 lg:py-40">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                id="approach-title"
                index="03"
                label="Approach & methodology"
                title="A clear process, patiently followed."
              />
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5 lg:col-start-8 lg:self-end">
              <p className="leading-relaxed text-muted">
                Good design depends on good decisions, made at the right time. Our four-stage
                process gives clients clarity on what happens when, what we need from them and
                what they will receive — while leaving room for discovery.
              </p>
            </Reveal>
          </div>

          <ol className="mt-16 grid border-t border-line md:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 100}
                className="border-b border-line py-10 md:px-6 md:first:pl-0 md:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0"
              >
                <p className="eyebrow flex justify-between text-muted">
                  <span className="text-bronze">{step.index}</span>
                  <span>{step.duration}</span>
                </p>
                <h3 className="mt-10 font-serif text-4xl font-light">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted">Durations are indicative and vary by project.</p>
        </Container>

        <Container className="mt-20 grid gap-8 md:grid-cols-12 lg:mt-32">
          <Reveal as="figure" className="md:col-span-7">
            <EditorialImage
              image={images.studio.plans}
              aspect="3/2"
              frame="lift"
              backdrop="left"
              sizes="(min-width: 768px) 58vw, 100vw"
            />
            <figcaption className="mt-10 text-xs text-muted md:mt-12 lg:mt-16">
              Listen — reading the site through maps, surveys and history.
            </figcaption>
          </Reveal>
          <Reveal as="figure" delay={150} className="md:col-span-4 md:col-start-9 md:mt-40">
            <EditorialImage
              image={images.studio.site}
              aspect="4/5"
              frame="mat"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <figcaption className="mt-4 text-xs text-muted">
              Build — remaining closely involved on site through to handover.
            </figcaption>
          </Reveal>
        </Container>

        <Container className="mt-20 flex flex-wrap gap-4 lg:mt-28">
          <ArrowLink href="/projects" variant="outline">
            See the work
          </ArrowLink>
          <ArrowLink href="/services" variant="outline">
            Our services
          </ArrowLink>
        </Container>
      </section>

      <ContactCta />
    </PageTransition>
  );
}
