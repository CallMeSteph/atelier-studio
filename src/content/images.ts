/**
 * Static image imports. Importing images (rather than referencing /public
 * paths) gives next/image intrinsic dimensions and automatic blur
 * placeholders, and keeps every asset bundled with the deployment.
 *
 * Photography: Unsplash (Unsplash License). See README for details.
 */
import homeHero from "@/assets/images/home/hero.jpg";

import studioDrawing from "@/assets/images/studio/drawing.jpg";
import studioPlans from "@/assets/images/studio/plans.jpg";
import studioSite from "@/assets/images/studio/site.jpg";
import studioSpiral from "@/assets/images/studio/spiral.jpg";
import studioTerracotta from "@/assets/images/studio/facade-terracotta.jpg";
import studioWhiteFacade from "@/assets/images/studio/facade-white.jpg";
import studioGlass from "@/assets/images/studio/glass.jpg";
import studioMetal from "@/assets/images/studio/facade-metal.jpg";
import studioBrick from "@/assets/images/studio/brick.jpg";
import studioNightFacade from "@/assets/images/studio/night-facade.jpg";

import servicesArchitecture from "@/assets/images/services/architecture.jpg";
import servicesCommercial from "@/assets/images/services/commercial.jpg";
import servicesResidential from "@/assets/images/services/residential.jpg";

import type { ImageAsset } from "@/types/content";

const img = (src: ImageAsset["src"], alt: string): ImageAsset => ({ src, alt });

export const images = {
  homeHero: img(
    homeHero,
    "Two-storey timber and black-clad house at dusk, its vertical timber screen glowing from within",
  ),
  studio: {
    drawing: img(
      studioDrawing,
      "Architect's hands drafting construction drawings with a pencil and scale rule",
    ),
    plans: img(studioPlans, "Overlapping site maps and survey plans spread across a desk"),
    site: img(
      studioSite,
      "Aerial view of a site team standing on a freshly poured concrete slab",
    ),
    spiral: img(
      studioSpiral,
      "Sculptural black ribbon facade curving against a pale sky",
    ),
    terracotta: img(
      studioTerracotta,
      "Undulating terracotta-coloured facade rising into a deep blue sky",
    ),
    whiteFacade: img(
      studioWhiteFacade,
      "Stacked white facade modules with recessed windows in soft daylight",
    ),
    glass: img(studioGlass, "Minimal glass tower dissolving into a white sky"),
    metal: img(studioMetal, "Angled metal facade fins casting rhythmic shadows"),
    brick: img(studioBrick, "Dark slate-clad building corner against a clear blue sky"),
    nightFacade: img(
      studioNightFacade,
      "Dark facade with illuminated timber slats at night",
    ),
  },
  services: {
    architecture: img(
      servicesArchitecture,
      "Perforated white facade screen above a vertical timber-clad base",
    ),
    commercial: img(
      servicesCommercial,
      "Glazed contemporary office building at dusk with landscaped forecourt",
    ),
    residential: img(
      servicesResidential,
      "Timber-clad house with a dark boundary wall and planted front garden",
    ),
  },
} as const;
