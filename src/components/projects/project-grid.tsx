import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

/**
 * Editorial, asymmetric project grid. A repeating four-item rhythm alternates
 * wide landscape and narrower portrait frames, with offsets on large screens,
 * so the portfolio reads like a magazine spread rather than a card list.
 */
type RhythmItem = {
  span: string;
  aspect: string;
  offset: string;
  frame: "mat" | "lift" | "outline";
  backdrop?: "left" | "right";
};

const rhythm: RhythmItem[] = [
  { span: "lg:col-span-7", aspect: "4/3", offset: "", frame: "lift", backdrop: "left" },
  { span: "lg:col-span-4 lg:col-start-9", aspect: "4/5", offset: "lg:mt-40", frame: "mat" },
  { span: "lg:col-span-5 lg:col-start-2", aspect: "4/5", offset: "", frame: "outline" },
  {
    span: "lg:col-span-6 lg:col-start-7",
    aspect: "5/4",
    offset: "lg:mt-28",
    frame: "lift",
    backdrop: "right",
  },
];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-20 md:grid-cols-2 md:gap-y-24 lg:grid-cols-12 lg:gap-y-32">
      {projects.map((project, index) => {
        const item = rhythm[index % rhythm.length];
        return (
          <li key={project.slug} className={cn(item.span, item.offset)}>
            {index < 2 ? (
              // Above the fold: render immediately so the images can be the LCP.
              <ProjectCard
                project={project}
                index={index}
                headingLevel="h2"
                aspect={item.aspect}
                frame={item.frame}
                backdrop={item.backdrop}
                showSummary
                priority
                sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
              />
            ) : (
              <Reveal delay={(index % 2) * 120}>
                <ProjectCard
                  project={project}
                  index={index}
                headingLevel="h2"
                  aspect={item.aspect}
                  frame={item.frame}
                  backdrop={item.backdrop}
                  showSummary
                  sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                />
              </Reveal>
            )}
          </li>
        );
      })}
    </ul>
  );
}
