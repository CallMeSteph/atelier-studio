"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { ProjectGrid } from "@/components/projects/project-grid";
import { cn } from "@/lib/utils";
import { projectCategories, type Project, type ProjectCategory } from "@/types/content";

type Filter = "all" | Lowercase<ProjectCategory>;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  ...projectCategories.map((category) => ({
    value: category.toLowerCase() as Filter,
    label: category,
  })),
];

function parseFilter(value: string | null): Filter {
  return filters.some((filter) => filter.value === value) ? (value as Filter) : "all";
}

function filterProjects(projects: Project[], filter: Filter) {
  return filter === "all"
    ? projects
    : projects.filter((project) => project.category.toLowerCase() === filter);
}

type ProjectsViewProps = {
  projects: Project[];
  active: Filter;
  onSelect?: (filter: Filter) => void;
  pending?: boolean;
};

/** Presentational filter bar and grid, shared by the live view and its fallback. */
export function ProjectsView({ projects, active, onSelect, pending }: ProjectsViewProps) {
  const visible = filterProjects(projects, active);
  const activeLabel = filters.find((f) => f.value === active)?.label ?? "All";

  return (
    <>
      <div className="sticky top-18 z-30 -mx-5 border-y border-line bg-canvas/95 px-5 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-20 lg:-mx-12 lg:px-12">
        <div className="flex items-center justify-between gap-6">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-1 flex [scrollbar-width:none] gap-1 overflow-x-auto py-3 pr-8 [mask-image:linear-gradient(to_right,#000_82%,transparent)] md:pr-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((filter) => {
              const count = filterProjects(projects, filter.value).length;
              const isActive = filter.value === active;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  disabled={count === 0}
                  onClick={() => onSelect?.(filter.value)}
                  className={cn(
                    "shrink-0 px-3 py-2 text-[0.8125rem] tracking-[0.1em] whitespace-nowrap uppercase transition-colors duration-300",
                    isActive ? "bg-ink text-canvas" : "text-muted hover:text-ink",
                    "disabled:cursor-not-allowed disabled:opacity-40",
                  )}
                >
                  {filter.label}
                  <sup className="ml-1 text-[0.625rem] tracking-normal">{count}</sup>
                </button>
              );
            })}
          </div>
          <p className="eyebrow hidden shrink-0 text-muted md:block" aria-hidden>
            {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {active === "all"
          ? `Showing all ${visible.length} projects`
          : `Showing ${visible.length} ${activeLabel.toLowerCase()} ${visible.length === 1 ? "project" : "projects"}`}
      </p>

      <div
        className={cn(
          "pt-14 transition-opacity duration-300 lg:pt-20",
          pending && "opacity-60",
        )}
      >
        {/* Re-keying replays the reveal animation for the new selection. */}
        <ProjectGrid key={active} projects={visible} />
      </div>
    </>
  );
}

/** Interactive projects view; the selected category lives in the URL (?category=). */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const active = parseFilter(searchParams.get("category"));

  const select = (filter: Filter) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filter === "all") params.delete("category");
    else params.set("category", filter);
    const query = params.toString();
    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  };

  return <ProjectsView projects={projects} active={active} onSelect={select} pending={pending} />;
}
