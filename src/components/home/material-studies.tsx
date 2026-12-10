import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/content/images";

const studies = [
  { image: images.studio.whiteFacade, caption: "Light", note: "Stacked white volumes" },
  { image: images.studio.spiral, caption: "Form", note: "A sculptural ribbon" },
  { image: images.studio.brick, caption: "Mass", note: "Slate against sky" },
];

/** A short visual interlude of architectural details. */
export function MaterialStudies() {
  return (
    <section aria-labelledby="studies-title" className="pb-24 lg:pb-40">
      <Container>
        <div className="flex items-baseline justify-between border-t border-line pt-6">
          <h2 id="studies-title" className="eyebrow text-muted">
            Studies in light, form &amp; mass
          </h2>
          <p className="eyebrow hidden text-muted sm:block">Reference details</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-8 md:grid-cols-3">
          {studies.map((study, index) => (
            <Reveal
              as="figure"
              key={study.caption}
              delay={index * 120}
              className={
                index === 2
                  ? "col-span-2 md:col-span-1"
                  : index === 1
                    ? "mt-10 md:mt-16"
                    : undefined
              }
            >
              <EditorialImage
                image={study.image}
                aspectClassName={index === 2 ? "aspect-[16/10] md:aspect-[3/4]" : "aspect-[3/4]"}
                sizes="(min-width: 768px) 33vw, 50vw"
                frame={index === 1 ? "mat" : "hairline"}
              />
              <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="font-serif text-xl italic">{study.caption}</span>
                <span className="text-xs text-muted">{study.note}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
