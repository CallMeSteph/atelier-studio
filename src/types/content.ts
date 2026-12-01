import type { StaticImageData } from "next/image";

export type ImageAsset = {
  src: StaticImageData;
  alt: string;
};

export const projectCategories = [
  "Residential",
  "Interiors",
  "Commercial",
  "Hospitality",
  "Renovation",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

/**
 * A row in a project's image sequence. Each row type maps to a deliberate
 * composition on the detail page rather than a uniform gallery.
 */
export type GalleryRow =
  | { layout: "full"; image: ImageAsset }
  | { layout: "pair"; images: [ImageAsset, ImageAsset] }
  | {
      layout: "offset";
      image: ImageAsset;
      side: "left" | "right";
      caption: string;
    };

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  status: "Completed" | "In construction";
  area: string;
  client: string;
  services: string[];
  materials: string[];
  /** One-line summary used on cards and in metadata. */
  summary: string;
  /** Opening statement on the detail page. */
  lede: string;
  description: string[];
  cover: ImageAsset;
  gallery: GalleryRow[];
  featured?: boolean;
};

export type Service = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  image: ImageAsset;
  relatedCategory?: ProjectCategory;
};
