import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { images } from "@/content/images";
import { principles } from "@/content/studio";

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="py-24 lg:py-40">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="relative pb-14 sm:pb-0 lg:col-span-5">
          <Reveal>
            <EditorialImage
              image={images.studio.terracotta}
              aspectClassName="aspect-[4/5] sm:aspect-[3/4]"
              sizes="(min-width: 1024px) 38vw, 100vw"
              frame="lift"
              backdrop="left"
            />
          </Reveal>
          <Reveal
            delay={200}
            className="absolute right-0 bottom-0 w-[44%] sm:-right-4 sm:-bottom-16 sm:w-[42%] lg:-right-16"
          >
            <EditorialImage
              image={images.studio.metal}
              aspect="1/1"
              sizes="(min-width: 1024px) 16vw, 44vw"
              frame="mat"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <Reveal>
            <SectionHeading
              id="philosophy-title"
              index="03"
              label="Philosophy"
              title={
                <>
                  A quiet architecture, <em>made to last.</em>
                </>
              }
            />
            <p className="mt-8 max-w-lg leading-relaxed text-muted">
              Our work is guided by a small set of convictions, refined over many projects. They
              shape every decision, from the orientation of a plan to the profile of a handrail.
            </p>
          </Reveal>

          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal as="li" key={principle.title} delay={index * 80}>
                <div className="border-t border-ink pt-5">
                  <p className="eyebrow text-bronze">0{index + 1}</p>
                  <h3 className="mt-4 font-serif text-2xl">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-14">
            <ArrowLink href="/studio">Our approach</ArrowLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
