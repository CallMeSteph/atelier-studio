import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { GalleryRow } from "@/types/content";

/**
 * Renders a project's image sequence. Each row type is a deliberate
 * composition — full-bleed, a staggered pair, or an image offset against a
 * caption — so the sequence reads with rhythm rather than as a uniform grid.
 */
export function ProjectGallery({ rows }: { rows: GalleryRow[] }) {
  return (
    <div className="flex flex-col gap-16 lg:gap-32">
      {rows.map((row, index) => {
        switch (row.layout) {
          case "full":
            return (
              <Reveal as="figure" key={index}>
                <EditorialImage
                  image={row.image}
                  aspectClassName="aspect-[4/3] md:aspect-[16/9]"
                  sizes="(min-width: 1600px) 1500px, 100vw"
                />
              </Reveal>
            );

          case "pair":
            return (
              <div key={index} className="grid gap-8 md:grid-cols-12 md:gap-8">
                <Reveal as="figure" className="md:col-span-6">
                  <EditorialImage
                    image={row.images[0]}
                    aspect="4/5"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </Reveal>
                <Reveal as="figure" delay={150} className="md:col-span-5 md:col-start-8 md:mt-32">
                  <EditorialImage
                    image={row.images[1]}
                    aspect="4/5"
                    sizes="(min-width: 768px) 42vw, 100vw"
                  />
                </Reveal>
              </div>
            );

          case "offset": {
            const portrait = row.image.src.height > row.image.src.width;
            const left = row.side === "left";
            return (
              <Reveal
                as="figure"
                key={index}
                className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8"
              >
                <EditorialImage
                  image={row.image}
                  aspect={portrait ? "4/5" : "3/2"}
                  sizes={portrait ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 768px) 66vw, 100vw"}
                  className={cn(
                    portrait ? "md:col-span-5" : "md:col-span-8",
                    left ? "md:col-start-1" : portrait ? "md:col-start-8" : "md:col-start-5",
                    "md:row-start-1",
                  )}
                />
                <figcaption
                  className={cn(
                    "max-w-xs border-t border-line pt-4 text-sm leading-relaxed text-muted md:row-start-1",
                    left
                      ? portrait
                        ? "md:col-span-4 md:col-start-8"
                        : "md:col-span-3 md:col-start-10"
                      : "md:col-span-3 md:col-start-1",
                  )}
                >
                  <span className="eyebrow mb-3 block text-bronze">
                    Fig. {String(index + 1).padStart(2, "0")}
                  </span>
                  {row.caption}
                </figcaption>
              </Reveal>
            );
          }
        }
      })}
    </div>
  );
}
