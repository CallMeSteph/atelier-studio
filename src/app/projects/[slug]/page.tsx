import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";

import { ContactCta } from "@/components/home/contact-cta";
import { PageTransition } from "@/components/layout/page-transition";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import {
  categoryToParam,
  getAdjacentProjects,
  getProject,
  getRelatedProjects,
  projects,
} from "@/content/projects";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  const title = `${project.title}, ${project.location}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${title} — ATELIER`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: project.cover.src.src,
          width: project.cover.src.width,
          height: project.cover.src.height,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ATELIER`,
      description: project.summary,
      images: [project.cover.src.src],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug);
  const { previous, next } = getAdjacentProjects(project.slug);
  const number = projects.findIndex((p) => p.slug === project.slug) + 1;
  const pad = (n: number) => String(n).padStart(2, "0");
  const imageCount =
    1 +
    project.gallery.reduce((total, row) => total + (row.layout === "pair" ? 2 : 1), 0);

  const keyFacts = [
    { label: "Location", value: project.location },
    { label: "Year", value: String(project.year) },
    { label: "Area", value: project.area },
    { label: "Status", value: project.status },
  ];

  // Structured data. The project is described as a creative work, and is
  // explicitly marked as a fictional concept.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title}, ${project.location}`,
    description: project.summary,
    url: new URL(`/projects/${project.slug}`, siteConfig.url).toString(),
    image: new URL(project.cover.src.src, siteConfig.url).toString(),
    dateCreated: String(project.year),
    genre: project.category,
    keywords: [...project.services, ...project.materials].join(", "),
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
    creativeWorkStatus: "Fictional portfolio concept",
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article aria-labelledby="project-title">
        <Container as="header" className="pt-32 sm:pt-36 lg:pt-44">
          <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-up">
            <nav aria-label="Breadcrumb">
              <ol className="eyebrow flex flex-wrap items-center gap-3 text-muted">
                <li>
                  <Link href="/projects" className="transition-colors hover:text-ink">
                    Projects
                  </Link>
                </li>
                <li aria-hidden className="text-line">
                  /
                </li>
                <li>
                  <Link
                    href={`/projects?category=${categoryToParam(project.category)}`}
                    className="transition-colors hover:text-ink"
                  >
                    {project.category}
                  </Link>
                </li>
                <li aria-hidden className="hidden text-line sm:block">
                  /
                </li>
                <li aria-current="page" className="hidden text-ink sm:block">
                  {project.title}
                </li>
              </ol>
            </nav>
            <p className="eyebrow figures text-muted">
              <span className="sr-only">Case study </span>
              <span className="text-bronze">{pad(number)}</span>
              <span aria-hidden> / </span>
              <span className="sr-only"> of </span>
              {pad(projects.length)}
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h1
              id="project-title"
              className="text-display-xl animate-fade-up font-serif font-light text-balance lg:col-span-8"
              style={{ animationDelay: "80ms" }}
            >
              {project.title}
            </h1>
            <p
              className="max-w-md animate-fade-up leading-relaxed text-ink-soft lg:col-span-4 lg:pb-3"
              style={{ animationDelay: "140ms" }}
            >
              {project.summary}
            </p>
          </div>
        </Container>

        <Container as="figure" className="mt-12 lg:mt-16">
          <ViewTransition name={`project-${project.slug}`} share="project-image" default="none">
            <EditorialImage
              image={project.cover}
              aspectClassName="aspect-[4/5] sm:aspect-[4/3] md:aspect-[16/9]"
              sizes="(min-width: 1600px) 1500px, 100vw"
              frame="lift"
              quality={82}
              priority
            />
          </ViewTransition>
          <figcaption className="sr-only">Fig. 01 — {project.cover.alt}</figcaption>

          {/* Key facts, set as a strip directly under the cover. */}
          <dl className="mt-px grid grid-cols-2 border-b border-line md:grid-cols-4">
            {keyFacts.map((fact, index) => (
              <div
                key={fact.label}
                className={cn(
                  "border-line py-5 md:py-6",
                  index % 2 === 0 ? "border-r pr-4" : "pl-4",
                  index < 2 && "border-b md:border-b-0",
                  "md:border-r md:px-6 md:first:pl-0 md:last:border-r-0",
                )}
              >
                <dt className="eyebrow text-muted">{fact.label}</dt>
                <dd className="figures mt-2 font-serif text-xl sm:text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>

        {/* 01 — Context: narrative and project information. */}
        <Container
          as="section"
          aria-labelledby="context-title"
          className="grid gap-16 py-20 lg:grid-cols-12 lg:gap-8 lg:py-32"
        >
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <Reveal>
              <h2 id="context-title" className="eyebrow flex items-center gap-4 text-muted">
                <span className="text-bronze">01</span>
                <span aria-hidden className="h-px w-10 bg-line" />
                Context &amp; concept
              </h2>
              <p className="text-display-sm mt-8 font-serif font-light text-balance">
                {project.lede}
              </p>
            </Reveal>
            <Reveal
              delay={100}
              className="mt-12 space-y-6 leading-relaxed text-ink-soft lg:columns-2 lg:gap-10 lg:space-y-0 [&>p]:break-inside-avoid lg:[&>p+p]:mt-6"
            >
              {project.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>
          </div>

          <aside aria-labelledby="info-title" className="lg:col-span-4 lg:row-start-1">
            <div className="border border-line bg-surface/60 p-6 sm:p-8 lg:sticky lg:top-32">
              <h2 id="info-title" className="eyebrow text-ink">
                Project information
              </h2>
              <dl className="mt-6 text-sm">
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-4">
                  <dt className="text-muted">Client</dt>
                  <dd>{project.client}</dd>
                </div>
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-4">
                  <dt className="text-muted">Services</dt>
                  <dd>
                    <ul className="space-y-1">
                      {project.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="border-t border-line pt-4">
                  <dt className="text-muted">Material palette</dt>
                  <dd className="mt-4">
                    <ul className="flex flex-wrap gap-2">
                      {project.materials.map((material) => (
                        <li
                          key={material}
                          className="border border-ink/15 bg-canvas px-3 py-1.5 text-xs tracking-wide"
                        >
                          {material}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <p className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                Fictional project created for a portfolio concept.
              </p>
            </div>
          </aside>
        </Container>

        {/* 02 — Image sequence. */}
        <Container as="section" aria-labelledby="images-title" className="pb-24 lg:pb-40">
          <div className="mb-14 flex items-baseline justify-between gap-6 border-t border-ink pt-5 lg:mb-20">
            <h2 id="images-title" className="eyebrow flex items-center gap-4 text-muted">
              <span className="text-bronze">02</span>
              <span aria-hidden className="h-px w-10 bg-line" />
              The project in images
            </h2>
            <p className="eyebrow figures text-muted">{pad(imageCount)} plates</p>
          </div>
          <ProjectGallery rows={project.gallery} />
        </Container>
      </article>

      {/* Project-to-project navigation. */}
      <nav aria-label="More projects" className="border-t border-line">
        <Container className="grid lg:grid-cols-12">
          <Link
            href={`/projects/${next.slug}`}
            className="group grid gap-6 py-12 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)] sm:items-end sm:gap-10 lg:col-span-8 lg:border-r lg:border-line lg:py-16 lg:pr-12"
          >
            <div>
              <span className="eyebrow flex items-center gap-2 text-muted">
                Next case study
                <ArrowRight
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </span>
              <span className="mt-5 block font-serif text-5xl leading-none font-light transition-colors duration-500 group-hover:text-bronze-deep sm:text-6xl lg:text-7xl">
                {next.title}
              </span>
              <span className="mt-4 block text-sm text-muted">
                {next.category} · {next.location}
              </span>
            </div>
            <EditorialImage
              image={next.cover}
              aspect="4/3"
              sizes="(min-width: 640px) 224px, 100vw"
              className="hidden sm:block"
              frame="outline"
              zoomOnHover
            />
          </Link>

          <div className="grid grid-cols-2 border-t border-line lg:col-span-4 lg:grid-cols-1 lg:border-t-0">
            <Link
              href={`/projects/${previous.slug}`}
              className="group flex flex-col justify-center gap-2 border-r border-line py-8 pr-4 lg:border-r-0 lg:border-b lg:pl-12"
            >
              <span className="eyebrow flex items-center gap-2 text-muted">
                <ArrowLeft
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-4 transition-transform duration-500 group-hover:-translate-x-1"
                />
                Previous
              </span>
              <span className="font-serif text-2xl transition-colors group-hover:text-bronze-deep">
                {previous.title}
              </span>
            </Link>
            <Link
              href="/projects"
              className="group flex flex-col justify-center gap-2 py-8 pl-4 lg:pl-12"
            >
              <span className="eyebrow flex items-center gap-2 text-muted">
                <LayoutGrid aria-hidden strokeWidth={1.25} className="size-4" />
                Index
              </span>
              <span className="font-serif text-2xl transition-colors group-hover:text-bronze-deep">
                All projects
              </span>
            </Link>
          </div>
        </Container>
      </nav>

      <section aria-labelledby="related-title" className="bg-surface py-24 lg:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="related-title" className="text-display-md font-serif font-light">
              Related projects
            </h2>
            <ArrowLink href="/projects">All projects</ArrowLink>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal
                as="li"
                key={item.slug}
                delay={index * 100}
                className={cn(index === 1 && "md:mt-16")}
              >
                <ProjectCard
                  project={item}
                  aspect="4/5"
                  frame={index === 1 ? "mat" : "outline"}
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <ContactCta title="Imagine what we could build together." />
    </PageTransition>
  );
}
