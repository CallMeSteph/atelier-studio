import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";

import { EditorialImage, type ImageFrame } from "@/components/ui/editorial-image";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

type ProjectCardProps = {
  project: Project;
  index?: number;
  aspect?: string;
  aspectClassName?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  /** Show the one-line summary under the title. */
  showSummary?: boolean;
  frame?: ImageFrame;
  backdrop?: "left" | "right";
  backdropTone?: "sand" | "canvas" | "surface";
};

export function ProjectCard({
  project,
  index,
  aspect = "4/3",
  aspectClassName,
  sizes,
  className,
  priority,
  headingLevel: Heading = "h3",
  showSummary,
  frame,
  backdrop,
  backdropTone,
}: ProjectCardProps) {
  return (
    <article className={cn("group relative", className)}>
      <Link
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-offset-4"
        aria-label={`${project.title} — ${project.category}, ${project.location}`}
      >
        <ViewTransition name={`project-${project.slug}`} share="project-image" default="none">
          <EditorialImage
            image={project.cover}
            aspect={aspect}
            aspectClassName={aspectClassName}
            sizes={sizes}
            priority={priority}
            frame={frame}
            backdrop={backdrop}
            backdropTone={backdropTone}
            zoomOnHover
          />
        </ViewTransition>

        {/* Extra clearance when a backdrop plane extends below the image. */}
        <div
          className={cn(
            "relative grid grid-cols-[1fr_auto] gap-x-6 border-t border-line pt-4",
            backdrop ? "mt-10 md:mt-12 lg:mt-16" : frame === "outline" ? "mt-7" : "mt-5",
          )}
        >
          <p className="eyebrow figures col-span-2 flex items-center gap-3 text-muted">
            {typeof index === "number" && (
              <span className="text-bronze">{String(index + 1).padStart(2, "0")}</span>
            )}
            <span>{project.category}</span>
            <span aria-hidden className="h-px w-6 bg-line" />
            <span>{project.year}</span>
          </p>
          <Heading className="mt-3 font-serif text-[1.75rem] leading-[1.1] font-normal transition-colors duration-500 group-hover:text-bronze-deep sm:text-[2rem]">
            {project.title}
          </Heading>
          <ArrowUpRight
            aria-hidden
            strokeWidth={1}
            className="mt-4 size-5 text-muted transition-[color,translate] duration-500 ease-atelier group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          />
          <p className="col-span-2 mt-1.5 text-sm text-muted">{project.location}</p>
          {showSummary && (
            <p className="col-span-2 mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              {project.summary}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
