import { images } from "@/content/images";
import { getProject } from "@/content/projects";
import type { Service } from "@/types/content";

const fromProject = (slug: string) => {
  const project = getProject(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project.cover;
};

export const services: Service[] = [
  {
    slug: "architecture",
    index: "01",
    title: "Architecture",
    summary: "New buildings shaped by site, climate and the way people actually live and work.",
    description:
      "From first sketches to the final site inspection, we lead the full architectural process. We begin with the land — its light, slope, views and history — and develop buildings that feel inevitable in their place: clear in plan, precise in detail and honest in material.",
    deliverables: [
      "Site analysis and feasibility",
      "Concept and schematic design",
      "Planning and permit applications",
      "Technical documentation",
      "Contract administration on site",
    ],
    image: images.services.architecture,
  },
  {
    slug: "interior-design",
    index: "02",
    title: "Interior Design",
    summary: "Interiors conceived together with the architecture — materials, light, joinery and furniture.",
    description:
      "We design interiors as a continuation of the building, not a layer applied afterwards. Every surface, fitting and piece of furniture is considered for how it feels to the hand and how it changes with daylight, so rooms remain calm, useful and quietly expressive for decades.",
    deliverables: [
      "Spatial planning",
      "Material and colour palettes",
      "Bespoke joinery design",
      "Lighting design",
      "Furniture, art and object curation",
    ],
    image: fromProject("maison-ardoise"),
    relatedCategory: "Interiors",
  },
  {
    slug: "residential",
    index: "03",
    title: "Residential Spaces",
    summary: "Private houses and apartments designed around the rhythms of a household.",
    description:
      "A home should fit its people precisely. We spend time understanding routines, rituals and the objects that matter, then shape spaces that support them — places to gather and places to retreat, framed by views and filled with good light.",
    deliverables: [
      "New private residences",
      "Apartment reconfiguration",
      "Extensions and additions",
      "Garden and terrace integration",
      "Full turnkey delivery",
    ],
    image: images.services.residential,
    relatedCategory: "Residential",
  },
  {
    slug: "commercial",
    index: "04",
    title: "Commercial Spaces",
    summary: "Workplaces, hospitality and retail that express a brand through space, not signage.",
    description:
      "For organisations, space is a strategic tool. We help clients translate culture and ambition into workplaces, hotels, restaurants and shops that work hard operationally while offering guests and teams a memorable, human experience.",
    deliverables: [
      "Workplace strategy and briefing",
      "Hospitality and retail concepts",
      "Interior architecture",
      "Brand-led spatial identity",
      "Fit-out coordination",
    ],
    image: images.services.commercial,
    relatedCategory: "Commercial",
  },
  {
    slug: "renovation-consulting",
    index: "05",
    title: "Renovation & Spatial Consulting",
    summary: "Careful transformation of existing buildings, and expert advice before you commit.",
    description:
      "The most sustainable building is often the one that already exists. We investigate, repair and adapt buildings with respect for their history. For clients at an early stage, our consulting service offers independent advice on sites, feasibility, briefs and budgets before design begins.",
    deliverables: [
      "Building surveys and condition reports",
      "Heritage-sensitive renovation",
      "Adaptive reuse strategies",
      "Pre-purchase site assessment",
      "Brief development and design reviews",
    ],
    image: fromProject("dockside-loft"),
    relatedCategory: "Renovation",
  },
];
