import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/content/images";

/** Closing call to action shared by several pages. */
export function ContactCta({
  title = "Let’s shape a place worth staying in.",
}: {
  title?: string;
}) {
  return (
    <section aria-labelledby="contact-cta-title" className="border-t border-line">
      <Container className="grid items-end gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-36">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow text-muted">
            <span className="text-bronze">—</span> New commissions
          </p>
          <h2
            id="contact-cta-title"
            className="text-display-lg mt-8 font-serif font-light text-balance"
          >
            {title}
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-muted">
            Tell us about your site, your brief or simply an idea. Every project begins with a
            conversation.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <ArrowLink
              href="/contact"
              variant="solid"
              icon="up-right"
              className="justify-between sm:justify-start"
            >
              Start a conversation
            </ArrowLink>
            <ArrowLink
              href="/services"
              variant="outline"
              className="justify-between sm:justify-start"
            >
              Explore services
            </ArrowLink>
          </div>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
          <EditorialImage
            image={images.studio.nightFacade}
            aspectClassName="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5]"
            sizes="(min-width: 1024px) 30vw, 100vw"
            frame="mat"
            backdrop="right"
          />
        </Reveal>
      </Container>
    </section>
  );
}
