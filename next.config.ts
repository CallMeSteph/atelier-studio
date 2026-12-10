import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  /*
   * Partial Prefetching is disabled deliberately. Every route on this site is
   * fully prerendered (including all project pages via generateStaticParams),
   * so prefetching whole pages per link is cheap and gives instant navigation
   * and shared-element view transitions. It also lets unknown project slugs
   * respond with a real 404 status instead of a streamed App Shell.
   */
  partialPrefetching: false,
  images: {
    // AVIF first (smaller for photography), WebP fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
