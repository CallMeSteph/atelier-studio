import { ProjectCard } from "@/components/projects/project-card";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProjects } from "@/content/projects";

export function FeaturedProjects() {
  const [first, second, third, fourth] = getFeaturedProjects();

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
            <ArrowLink href="/projects">View all projects</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 lg:mt-24 lg:grid-cols-12 lg:gap-y-28">
          {first && (
            <Reveal className="lg:col-span-12">
              <ProjectCard
                project={first}
                aspectClassName="aspect-[4/3] md:aspect-[16/8]"
                sizes="(min-width: 1600px) 1500px, 100vw"
              />
            </Reveal>
          )}
          {second && (
            <Reveal className="lg:col-span-5">
              <ProjectCard project={second} aspect="4/5" sizes="(min-width: 1024px) 40vw, 100vw" />
            </Reveal>
          )}
          {third && (
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7 lg:mt-48">
              <ProjectCard project={third} aspect="4/3" sizes="(min-width: 1024px) 50vw, 100vw" />
            </Reveal>
          )}
          {fourth && (
            <Reveal className="lg:col-span-8 lg:col-start-3">
              <ProjectCard project={fourth} aspect="3/2" sizes="(min-width: 1024px) 66vw, 100vw" />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
