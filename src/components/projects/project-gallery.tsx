import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { GalleryRow } from "@/types/content";

const fig = (n: number) => `Fig. ${String(n).padStart(2, "0")}`;

/** Small plate label under an image: figure number, optional note. */
function PlateLabel({ number, note, className }: { number: number; note?: string; className?: string }) {
  return (
    <figcaption
      className={cn("mt-3 flex items-baseline gap-4 text-xs text-muted", className)}
    >
      <span className="eyebrow figures shrink-0 text-bronze">{fig(number)}</span>
      {note && <span className="leading-relaxed">{note}</span>}
    </figcaption>
  );
}

/**
 * Renders a project's image sequence. Each row type is a deliberate
 * composition — a framed full-width plate, a staggered pair mounted on a
 * tinted panel, or an image offset against a caption over a backdrop plane —
 * so the sequence reads with rhythm rather than as a uniform grid. Figures
 * are numbered continuously (the cover is Fig. 01).
 */
export function ProjectGallery({ rows }: { rows: GalleryRow[] }) {
  // Continuous figure numbering across rows; the cover is figure 1.
  const numbered = rows.map((row, index) => ({
    row,
    start:
      2 +
      rows
        .slice(0, index)
        .reduce((total, previous) => total + (previous.layout === "pair" ? 2 : 1), 0),
  }));

  return (
    <div className="flex flex-col gap-20 lg:gap-36">
      {numbered.map(({ row, start }, index) => {
        switch (row.layout) {
          case "full":
            return (
              <Reveal as="figure" key={index}>
                <EditorialImage
                  image={row.image}
                  aspectClassName="aspect-[4/3] md:aspect-[16/9]"
                  sizes="(min-width: 1600px) 1500px, 100vw"
                  frame="lift"
                />
                <PlateLabel number={start} />
              </Reveal>
            );

          case "pair":
            return (
              <div
                key={index}
                className="relative isolate grid gap-10 md:grid-cols-12 md:gap-8 md:py-16 lg:py-20"
              >
                {/* Tinted panel that both images are mounted against. */}
                <span
                  aria-hidden
                  className="absolute top-[38%] -bottom-6 -left-3 right-[30%] -z-10 bg-surface sm:-left-5 md:inset-y-0 md:right-[8%] md:left-[18%]"
                />
                <Reveal as="figure" className="md:col-span-6 md:col-start-1">
                  <EditorialImage
                    image={row.images[0]}
                    aspect="4/5"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    frame="lift"
                  />
                  <PlateLabel number={start} />
                </Reveal>
                <Reveal
                  as="figure"
                  delay={150}
                  className="w-[82%] justify-self-end md:col-span-4 md:col-start-8 md:w-auto md:justify-self-auto md:self-end"
                >
                  <EditorialImage
                    image={row.images[1]}
                    aspect="4/5"
                    sizes="(min-width: 768px) 34vw, 82vw"
                    frame="lift"
                  />
                  <PlateLabel number={start + 1} />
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
                className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8"
              >
                <EditorialImage
                  image={row.image}
                  aspect={portrait ? "4/5" : "3/2"}
                  sizes={portrait ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 768px) 66vw, 100vw"}
                  frame="lift"
                  backdrop={left ? "left" : "right"}
                  className={cn(
                    portrait ? "md:col-span-5" : "md:col-span-8",
                    left ? "md:col-start-1" : portrait ? "md:col-start-8" : "md:col-start-5",
                    "md:row-start-1",
                  )}
                />
                <figcaption
                  className={cn(
                    "max-w-xs border-t border-ink/20 pt-4 text-sm leading-relaxed text-ink-soft md:row-start-1 md:mb-2",
                    left
                      ? portrait
                        ? "md:col-span-4 md:col-start-8"
                        : "md:col-span-3 md:col-start-10"
                      : "md:col-span-3 md:col-start-1",
                  )}
                >
                  <span className="eyebrow figures mb-3 block text-bronze">{fig(start)}</span>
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
