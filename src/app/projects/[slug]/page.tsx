import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ContactCta } from "@/components/home/contact-cta";
import { PageTransition } from "@/components/layout/page-transition";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import {
  categoryToParam,
  getAdjacentProjects,
  getProject,
  getRelatedProjects,
  projects,
} from "@/content/projects";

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

  const facts = [
    { label: "Location", value: project.location },
    { label: "Year", value: String(project.year) },
    { label: "Status", value: project.status },
    { label: "Area", value: project.area },
    { label: "Client", value: project.client },
  ];

  return (
    <PageTransition>
      <article>
        <Container as="header" className="pt-32 sm:pt-36 lg:pt-44">
          <nav aria-label="Breadcrumb" className="animate-fade-up">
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
              <li aria-hidden className="text-line">
                /
              </li>
              <li aria-current="page" className="text-ink">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <h1
              className="text-display-xl animate-fade-up font-serif font-light lg:col-span-8"
              style={{ animationDelay: "80ms" }}
            >
              {project.title}
            </h1>
            <p
              className="eyebrow animate-fade-up text-muted lg:col-span-4 lg:pb-4 lg:text-right"
              style={{ animationDelay: "140ms" }}
            >
              {project.location} <span className="mx-2 text-bronze">·</span> {project.year}
            </p>
          </div>
        </Container>

        <Container className="mt-12 lg:mt-16">
          <ViewTransition name={`project-${project.slug}`} share="project-image" default="none">
            <EditorialImage
              image={project.cover}
              aspectClassName="aspect-[4/3] md:aspect-[16/9]"
              sizes="(min-width: 1600px) 1500px, 100vw"
              priority
            />
          </ViewTransition>
        </Container>

        <Container className="grid gap-16 py-20 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <aside aria-label="Project information" className="order-2 lg:order-none lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="eyebrow text-muted">Project information</h2>
              <dl className="mt-6 border-t border-line">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 text-sm"
                  >
                    <dt className="text-muted">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 text-sm">
                  <dt className="text-muted">Services</dt>
                  <dd>
                    <ul>
                      {project.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 text-sm">
                  <dt className="text-muted">Materials</dt>
                  <dd>
                    <ul>
                      {project.materials.map((material) => (
                        <li key={material}>{material}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 text-xs leading-relaxed text-muted">
                Fictional project created for a portfolio concept.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="text-display-sm font-serif font-light text-balance">{project.lede}</p>
            </Reveal>
            <Reveal delay={100} className="mt-12 space-y-6 leading-relaxed text-ink-soft lg:columns-2 lg:gap-10 lg:space-y-0 [&>p]:break-inside-avoid lg:[&>p+p]:mt-6">
              {project.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </Container>

        <Container as="section" aria-label="Project images" className="pb-24 lg:pb-40">
          <ProjectGallery rows={project.gallery} />
        </Container>
      </article>

      <Container as="nav" aria-label="More projects" className="border-t border-line">
        <div className="grid grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex flex-col gap-3 border-r border-line py-10 pr-4 sm:pr-8 lg:py-14"
          >
            <span className="eyebrow flex items-center gap-2 text-muted">
              <ArrowLeft
                aria-hidden
                strokeWidth={1.25}
                className="size-4 transition-transform duration-500 group-hover:-translate-x-1"
              />
              Previous
            </span>
            <span className="font-serif text-2xl transition-colors group-hover:text-bronze-deep sm:text-4xl">
              {previous.title}
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-3 py-10 pl-4 text-right sm:pl-8 lg:py-14"
          >
            <span className="eyebrow flex items-center gap-2 text-muted">
              Next
              <ArrowRight
                aria-hidden
                strokeWidth={1.25}
                className="size-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </span>
            <span className="font-serif text-2xl transition-colors group-hover:text-bronze-deep sm:text-4xl">
              {next.title}
            </span>
          </Link>
        </div>
      </Container>

      <section aria-labelledby="related-title" className="bg-surface py-24 lg:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="related-title" className="text-display-md font-serif font-light">
              Related projects
            </h2>
            <ArrowLink href="/projects">All projects</ArrowLink>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * 100}>
                <ProjectCard
                  project={item}
                  aspect="4/5"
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
