import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

// Extend with new routes as they are added.
const routes = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}
