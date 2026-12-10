import Link from "next/link";
import { ViewTransition } from "react";

import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProjects, projects } from "@/content/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

/**
 * Each featured project is set as a small editorial spread — image, index,
 * title, summary and key facts — alternating sides and proportions, so the
 * selection reads as a sequence of case studies rather than a card grid.
 */
const spreads = [
  {
    image: "lg:col-span-8",
    text: "lg:col-span-4",
    aspect: "aspect-[4/3] lg:aspect-[16/11]",
    sizes: "(min-width: 1024px) 62vw, 100vw",
    frame: "hairline",
    backdrop: "left",
    focus: undefined,
  },
  {
    image: "lg:col-span-5 lg:col-start-8",
    text: "lg:col-span-4 lg:col-start-2",
    aspect: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 38vw, 100vw",
    frame: "mat",
    backdrop: undefined,
    focus: "center 60%",
  },
  {
    image: "lg:col-span-7 lg:col-start-1",
    text: "lg:col-span-4 lg:col-start-9",
    aspect: "aspect-[4/3] lg:aspect-[3/2]",
    sizes: "(min-width: 1024px) 55vw, 100vw",
    frame: "lift",
    backdrop: undefined,
    focus: undefined,
  },
  {
    image: "lg:col-span-6 lg:col-start-7",
    text: "lg:col-span-4 lg:col-start-2",
    aspect: "aspect-[4/5] lg:aspect-[5/6]",
    sizes: "(min-width: 1024px) 46vw, 100vw",
    frame: "hairline",
    backdrop: "right",
    focus: "center 70%",
  },
] as const;

function Spread({ project, position }: { project: Project; position: number }) {
  const layout = spreads[position % spreads.length];
  const number = projects.findIndex((p) => p.slug === project.slug) + 1;
  const imageFirst = position % 2 === 0;

  return (
    <article
      aria-labelledby={`featured-${project.slug}`}
      className="grid gap-8 md:gap-10 lg:grid-cols-12 lg:items-center lg:gap-8"
    >
      <Reveal className={cn(layout.image, !imageFirst && "lg:order-2")}>
        <Link
          href={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden
          className="group block"
        >
          <ViewTransition name={`project-${project.slug}`} share="project-image" default="none">
            <EditorialImage
              image={project.cover}
              aspectClassName={layout.aspect}
              sizes={layout.sizes}
              frame={layout.frame}
              backdrop={layout.backdrop}
              backdropTone="canvas"
              matTone="canvas"
              focus={layout.focus}
              zoomOnHover
            />
          </ViewTransition>
        </Link>
      </Reveal>

      <Reveal delay={120} className={cn(layout.text, !imageFirst && "lg:order-1")}>
        <div className="flex items-baseline gap-5 border-b border-ink/15 pb-5">
          <span
            aria-hidden
            className="figures font-serif text-6xl leading-none font-light text-bronze lg:text-7xl"
          >
            {String(number).padStart(2, "0")}
          </span>
          <p className="eyebrow text-muted">
            {project.category}
            <span className="sr-only">, </span>
            <span aria-hidden className="mx-2">
              ·
            </span>
            {project.year}
          </p>
        </div>
        <h3
          id={`featured-${project.slug}`}
          className="mt-6 font-serif text-4xl leading-[1.05] font-light text-balance sm:text-5xl"
        >
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-500 hover:text-bronze-deep"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">{project.summary}</p>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
          <div>
            <dt className="eyebrow text-muted">Location</dt>
            <dd className="mt-1.5">{project.location}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Area</dt>
            <dd className="figures mt-1.5">{project.area}</dd>
          </div>
        </dl>
        <ArrowLink href={`/projects/${project.slug}`} className="mt-10">
          <span>
            View case study<span className="sr-only">: {project.title}</span>
          </span>
        </ArrowLink>
      </Reveal>
    </article>
  );
}

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section aria-labelledby="featured-title" className="bg-surface py-24 lg:py-36">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              id="featured-title"
              index="02"
              label="Selected work"
              title="Projects that belong to their place."
              className="max-w-3xl"
            />
          </Reveal>
          <Reveal delay={100}>
            <ArrowLink href="/projects">
              View all {projects.length} projects
            </ArrowLink>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-24 md:gap-28 lg:mt-28 lg:gap-40">
          {featured.map((project, position) => (
            <Spread key={project.slug} project={project} position={position} />
          ))}
        </div>
      </Container>
    </section>
  );
}
