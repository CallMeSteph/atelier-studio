import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";

const staticRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/studio", priority: 0.7 },
  { path: "/services", priority: 0.8 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteConfig.url).toString();

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: url(path),
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...projects.map((project) => ({
      url: url(`/projects/${project.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.7,
      images: [url(project.cover.src.src)],
    })),
  ];
}
