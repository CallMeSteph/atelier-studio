import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactCta } from "@/components/home/contact-cta";
import { PageTransition } from "@/components/layout/page-transition";
import { ProjectsExplorer, ProjectsView } from "@/components/projects/projects-explorer";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected architecture and interior design projects by ATELIER — residential, commercial, hospitality and renovation work (fictional portfolio concept).",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — ATELIER",
    url: "/projects",
    images: [{ url: projects[0].cover.src.src, alt: projects[0].cover.alt }],
  },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <PageIntro
        label="Portfolio"
        title={
          <>
            Selected <em>projects</em>
          </>
        }
        intro={
          <p>
            Houses, workplaces, hotels and careful renovations. Each project is a response to a
            particular site, client and climate — filter by discipline to explore the work.
          </p>
        }
        aside={
          <p className="max-w-xs border-l border-bronze pl-4 text-xs leading-relaxed text-muted">
            A fictional portfolio: the studio, projects, clients and locations are invented for
            demonstration. Photography via Unsplash.
          </p>
        }
      />

      <Container className="pb-24 lg:pb-40">
        {/* The filter reads the URL, so it renders on the client; the fallback shows every project. */}
        <Suspense fallback={<ProjectsView projects={projects} active="all" />}>
          <ProjectsExplorer projects={projects} />
        </Suspense>
      </Container>

      <ContactCta title="Have a project in mind?" />
    </PageTransition>
  );
}
