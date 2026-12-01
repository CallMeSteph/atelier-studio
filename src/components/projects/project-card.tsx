import Link from "next/link";
import { ViewTransition } from "react";

import { EditorialImage } from "@/components/ui/editorial-image";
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
            zoomOnHover
          />
        </ViewTransition>

        <div className="mt-5 flex items-start justify-between gap-6 border-t border-line pt-4">
          <div>
            <Heading className="font-serif text-2xl leading-tight font-normal transition-colors duration-500 group-hover:text-bronze-deep sm:text-[1.75rem]">
              {project.title}
            </Heading>
            <p className="mt-1.5 text-sm text-muted">
              {project.category}
              <span aria-hidden className="mx-2 text-line">
                /
              </span>
              {project.location}
            </p>
          </div>
          <p className="eyebrow shrink-0 pt-2 text-muted">
            {typeof index === "number" && (
              <span className="mr-3 text-bronze">{String(index + 1).padStart(2, "0")}</span>
            )}
            {project.year}
          </p>
        </div>
      </Link>
    </article>
  );
}
