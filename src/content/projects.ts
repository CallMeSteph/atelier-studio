/**
 * Fictional portfolio projects. Names, clients, locations and figures are
 * invented for this portfolio concept.
 */
import eucalypt01 from "@/assets/images/projects/eucalypt-house/01.jpg";
import eucalypt02 from "@/assets/images/projects/eucalypt-house/02.jpg";
import eucalypt03 from "@/assets/images/projects/eucalypt-house/03.jpg";
import eucalypt04 from "@/assets/images/projects/eucalypt-house/04.jpg";
import eucalypt05 from "@/assets/images/projects/eucalypt-house/05.jpg";

import lantern01 from "@/assets/images/projects/lantern-house/01.jpg";
import lantern02 from "@/assets/images/projects/lantern-house/02.jpg";
import lantern03 from "@/assets/images/projects/lantern-house/03.jpg";
import lantern04 from "@/assets/images/projects/lantern-house/04.jpg";

import calcare01 from "@/assets/images/projects/villa-calcare/01.jpg";
import calcare02 from "@/assets/images/projects/villa-calcare/02.jpg";
import calcare03 from "@/assets/images/projects/villa-calcare/03.jpg";
import calcare04 from "@/assets/images/projects/villa-calcare/04.jpg";
import calcare05 from "@/assets/images/projects/villa-calcare/05.jpg";

import ridge01 from "@/assets/images/projects/ridge-pavilion/01.jpg";
import ridge02 from "@/assets/images/projects/ridge-pavilion/02.jpg";
import ridge03 from "@/assets/images/projects/ridge-pavilion/03.jpg";
import ridge04 from "@/assets/images/projects/ridge-pavilion/04.jpg";

import foundry01 from "@/assets/images/projects/foundry-workplace/01.jpg";
import foundry02 from "@/assets/images/projects/foundry-workplace/02.jpg";
import foundry03 from "@/assets/images/projects/foundry-workplace/03.jpg";
import foundry04 from "@/assets/images/projects/foundry-workplace/04.jpg";

import ardoise01 from "@/assets/images/projects/maison-ardoise/01.jpg";
import ardoise02 from "@/assets/images/projects/maison-ardoise/02.jpg";
import ardoise03 from "@/assets/images/projects/maison-ardoise/03.jpg";
import ardoise04 from "@/assets/images/projects/maison-ardoise/04.jpg";
import ardoise05 from "@/assets/images/projects/maison-ardoise/05.jpg";

import alba01 from "@/assets/images/projects/hotel-alba/01.jpg";
import alba02 from "@/assets/images/projects/hotel-alba/02.jpg";
import alba03 from "@/assets/images/projects/hotel-alba/03.jpg";
import alba04 from "@/assets/images/projects/hotel-alba/04.jpg";

import dockside01 from "@/assets/images/projects/dockside-loft/01.jpg";
import dockside02 from "@/assets/images/projects/dockside-loft/02.jpg";
import dockside03 from "@/assets/images/projects/dockside-loft/03.jpg";
import dockside04 from "@/assets/images/projects/dockside-loft/04.jpg";
import dockside05 from "@/assets/images/projects/dockside-loft/05.jpg";

import type { Project, ProjectCategory } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "eucalypt-house",
    title: "Eucalypt House",
    category: "Residential",
    location: "Melbourne, Australia",
    year: 2024,
    status: "Completed",
    area: "410 m²",
    client: "Private family",
    services: ["Architecture", "Interior design", "Landscape coordination"],
    materials: ["Blackbutt timber", "Charred cladding", "Board-formed concrete", "Bronze hardware"],
    summary:
      "A family house that steps beneath a century-old river red gum, its dark timber volumes framing light, shade and garden.",
    lede: "The tree came first. Every line of the plan was drawn to protect its roots, borrow its shade and frame its silhouette from within.",
    description: [
      "Set on a long suburban lot, the house is composed of two offset volumes: a charred-timber upper level that hovers above a glazed, timber-lined ground floor. The split allows the living spaces to open fully to the garden while the bedrooms above remain private, screened by deep reveals and the canopy of the existing eucalypt.",
      "Inside, a single blackbutt wall runs the length of the plan, organising storage, the hearth and the stair. Materials are left honest and tactile — oiled timber, polished concrete, linen and bronze — so the interior ages gently alongside the garden it looks onto.",
    ],
    cover: {
      src: eucalypt01,
      alt: "Timber and black-clad house beneath a large eucalyptus tree at dusk, its glazed living room lit from within",
    },
    gallery: [
      {
        layout: "full",
        image: {
          src: eucalypt02,
          alt: "Black upper volume floating above a timber-lined ground floor beside a mature gum tree",
        },
      },
      {
        layout: "offset",
        side: "right",
        caption:
          "A continuous blackbutt wall organises storage, hearth and stair, and slides open to the garden terrace.",
        image: {
          src: eucalypt03,
          alt: "Living and dining space with a timber feature wall and wide sliding glass doors to the garden",
        },
      },
      {
        layout: "pair",
        images: [
          {
            src: eucalypt04,
            alt: "Low grey sofa in front of a timber wall with the terrace visible beyond",
          },
          {
            src: eucalypt05,
            alt: "Open-plan living area with soft seating, timber panelling and the kitchen beyond",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "villa-calcare",
    title: "Villa Calcare",
    category: "Residential",
    location: "Mallorca, Spain",
    year: 2024,
    status: "Completed",
    area: "520 m²",
    client: "Private client",
    services: ["Architecture", "Interior design", "Pool and terrace design"],
    materials: ["Lime render", "Marès sandstone", "Iroko timber", "Honed limestone"],
    summary:
      "Lime-washed volumes arranged around a long pool, tuned to the Mediterranean sun and the shade of a single timber canopy.",
    lede: "Calcare — limestone in Italian — names the material and the mood: white walls that soften with every hour of the day.",
    description: [
      "The villa is a composition of simple, lime-rendered boxes stepping down a gentle slope towards the sea. A deep iroko soffit shelters the main living level, drawing a precise horizon line and casting a band of cool shade across the terrace through the hottest hours.",
      "Openings are few but generous. Walls are thick enough to hold the night's coolness, and local marès stone grounds the plinth. Inside, a restrained palette of limestone, timber and plaster lets the changing light do the decorative work.",
    ],
    cover: {
      src: calcare01,
      alt: "White lime-rendered villa with a long swimming pool, stone wall and lawn under a clear sky",
    },
    gallery: [
      {
        layout: "full",
        image: {
          src: calcare02,
          alt: "Two-storey white villa with a timber soffit overhanging a reflecting pool",
        },
      },
      {
        layout: "offset",
        side: "left",
        caption:
          "The entrance court is a quiet study in shadow: stacked white volumes and a single olive tree.",
        image: {
          src: calcare03,
          alt: "Stacked white stucco volumes and a planted entrance path in bright sun",
        },
      },
      {
        layout: "pair",
        images: [
          {
            src: calcare04,
            alt: "Living room opening directly onto the pool terrace through full-height glazing",
          },
          {
            src: calcare05,
            alt: "Grey stone bathroom with a freestanding tub, round mirror and timber vanity",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "foundry-workplace",
    title: "Foundry Workplace",
    category: "Commercial",
    location: "Rotterdam, Netherlands",
    year: 2023,
    status: "Completed",
    area: "2,150 m²",
    client: "Engineering consultancy",
    services: ["Workplace strategy", "Interior architecture", "Furniture and lighting"],
    materials: ["Exposed concrete", "Steel glazing", "Oak", "Wool textiles"],
    summary:
      "A headquarters for an engineering consultancy, carved from a raw concrete frame and finished with warm oak and soft acoustics.",
    lede: "We kept the building's bones on show and invested in what people touch: tables, thresholds, light and sound.",
    description: [
      "The brief asked for a workplace that felt less like an office and more like a studio. We stripped the existing concrete frame back to its structure, opened the floor plates to full-height glazing and inserted a sequence of glass rooms along a single, legible spine.",
      "Oak joinery, wool upholstery and acoustic ceilings temper the industrial shell. Furniture was designed for flexible use — long tables for collaborative work, enclosed rooms for focus, and a lounge that doubles as an event space.",
    ],
    cover: {
      src: foundry01,
      alt: "Open-plan workspace with exposed concrete ceiling, full-height windows and long timber tables",
    },
    gallery: [
      {
        layout: "offset",
        side: "left",
        caption:
          "Glass meeting rooms line a single spine, giving the floor plate a clear and calm structure.",
        image: {
          src: foundry02,
          alt: "Long corridor lined with glass meeting rooms and dark timber joinery",
        },
      },
      {
        layout: "pair",
        images: [
          {
            src: foundry03,
            alt: "Lounge with soft upholstered chairs, timber shelving and steel-framed windows",
          },
          {
            src: foundry04,
            alt: "Boardroom with a long timber table, leather chairs and city views",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "hotel-alba",
    title: "Hotel Alba",
    category: "Hospitality",
    location: "Marrakech, Morocco",
    year: 2022,
    status: "Completed",
    area: "4,800 m² · 38 keys",
    client: "Independent hotel group",
    services: ["Architecture", "Interior design", "Landscape coordination"],
    materials: ["Tadelakt plaster", "Zellige tile", "Cedar", "Rammed earth"],
    summary:
      "A low, whitewashed hotel of courtyards and arcades, where palms, water and shade choreograph the passage of the day.",
    lede: "Alba means dawn. The hotel is planned around the softest hours — early light on white plaster, and evening reflected in still water.",
    description: [
      "Thirty-eight rooms are distributed across a series of single- and two-storey pavilions, each turned inward to a planted courtyard. Long arcades connect them, offering shade, framing views and drawing guests slowly towards the central pool garden.",
      "Traditional tadelakt and zellige were developed with local craftspeople and used with restraint. The palette is deliberately limited, so that palms, water and the shifting colour of the sky provide the drama.",
    ],
    cover: {
      src: alba01,
      alt: "Whitewashed low-rise hotel buildings and tall palms reflected in a pool at dusk",
    },
    gallery: [
      {
        layout: "offset",
        side: "right",
        caption:
          "A procession of arches leads from the street into the first courtyard, cooling and quieting the visitor.",
        image: {
          src: alba02,
          alt: "Sequence of white plaster arches receding into soft light",
        },
      },
      {
        layout: "full",
        image: {
          src: alba04,
          alt: "Guest lounge with low furniture and floor-to-ceiling glazing onto a planted terrace",
        },
      },
      {
        layout: "offset",
        side: "left",
        caption:
          "The restaurant is the darkest room in the hotel — cedar, candlelight and a long bar for the evening.",
        image: {
          src: alba03,
          alt: "Dimly lit restaurant with timber surfaces, dark chairs and pendant lighting",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "lantern-house",
    title: "Lantern House",
    category: "Residential",
    location: "Auckland, New Zealand",
    year: 2023,
    status: "Completed",
    area: "285 m²",
    client: "Private couple",
    services: ["Architecture", "Interior design"],
    materials: ["Shou sugi ban cedar", "Concrete", "Glass", "Blackened steel"],
    summary:
      "A charred-cedar volume punctured by tall slot windows that glow like a lantern at dusk.",
    lede: "By day it is a quiet dark box. At night it becomes the brightest, gentlest object on the street.",
    description: [
      "The house sits on a modest suburban lot with neighbours close on every side. Rather than open outward, the upper volume is wrapped in charred cedar and cut with a rhythm of tall, narrow windows that admit light and sky while preserving privacy.",
      "Below, the ground floor is a continuous glazed living space opening to a sheltered lawn. A folded steel stair with glass balustrade connects the two levels and acts as the home's vertical lightwell.",
    ],
    cover: {
      src: lantern01,
      alt: "Black timber-clad house at dusk with tall slot windows glowing warmly above a lawn",
    },
    gallery: [
      {
        layout: "full",
        image: {
          src: lantern02,
          alt: "Lantern House seen from the street with timber gate, garden steps and gum trees",
        },
      },
      {
        layout: "offset",
        side: "left",
        caption:
          "A folded steel stair rises beside a board-formed concrete wall, bringing daylight deep into the plan.",
        image: {
          src: lantern03,
          alt: "Dining area with a dark table beside an open stair with glass balustrade and concrete wall",
        },
      },
      {
        layout: "offset",
        side: "right",
        caption: "The kitchen is reduced to a few precise elements: white, oak and two black pendants.",
        image: {
          src: lantern04,
          alt: "Minimal white kitchen with oak cabinetry and black pendant lights",
        },
      },
    ],
  },
  {
    slug: "maison-ardoise",
    title: "Maison Ardoise",
    category: "Interiors",
    location: "Paris, France",
    year: 2024,
    status: "Completed",
    area: "160 m²",
    client: "Private client",
    services: ["Interior design", "Joinery design", "Art and object curation"],
    materials: ["Slate", "Limewash", "Linen", "Smoked oak"],
    summary:
      "A Haussmann apartment reimagined in slate, limewash and linen — calm, tactile and quietly theatrical.",
    lede: "Ardoise is the slate of Paris rooftops. We brought its colour indoors, then balanced it with soft, light-filled rooms.",
    description: [
      "The apartment's original mouldings and parquet were retained and repaired, while later partitions were removed to restore the enfilade of rooms. A single deep slate tone anchors the bedroom suite; elsewhere walls are limewashed in warm, chalky whites.",
      "Furniture was edited to a few pieces with presence — a turned oak side table, a low linen sofa, a sculptural stair light — so each room reads clearly and changes subtly with the Parisian light.",
    ],
    cover: {
      src: ardoise01,
      alt: "Bedroom with a deep charcoal wall, linen bedding and tall windows onto greenery",
    },
    gallery: [
      {
        layout: "pair",
        images: [
          {
            src: ardoise02,
            alt: "Pale linen sofa with a knitted throw beside a turned timber side table",
          },
          {
            src: ardoise05,
            alt: "Staircase with oak treads, black steel rail and a cascade of globe pendants",
          },
        ],
      },
      {
        layout: "offset",
        side: "right",
        caption:
          "Rooms are edited to a few objects with presence, letting limewashed walls hold the light.",
        image: {
          src: ardoise03,
          alt: "Calm white room with a black sofa, white chest of drawers, floor lamp and dried grasses",
        },
      },
      {
        layout: "offset",
        side: "left",
        caption: "The bathroom pairs monochrome surfaces with a single sculptural freestanding bath.",
        image: {
          src: ardoise04,
          alt: "Monochrome bathroom with freestanding bath and black fittings",
        },
      },
    ],
  },
  {
    slug: "ridge-pavilion",
    title: "Ridge Pavilion",
    category: "Hospitality",
    location: "Santa Ynez Valley, California",
    year: 2022,
    status: "Completed",
    area: "340 m²",
    client: "Vineyard estate",
    services: ["Architecture", "Interior design", "Landscape coordination"],
    materials: ["Glass", "Douglas fir", "Weathering steel", "Polished concrete"],
    summary:
      "A glass guest pavilion for a vineyard estate, held beneath a thin roof plane on the crest of a ridge.",
    lede: "A roof, a floor and very little in between — the landscape is the architecture.",
    description: [
      "Commissioned as a guest pavilion and tasting room for a family vineyard, the building is a single floor plate of polished concrete beneath a cantilevered roof. Floor-to-ceiling glass dissolves the boundary between interior and the rolling hills beyond.",
      "A reflecting pool extends the plinth to the west, catching the sunset and cooling evening breezes. Douglas fir lines the ceiling, bringing warmth and softening acoustics within the otherwise transparent volume.",
    ],
    cover: {
      src: ridge01,
      alt: "Glass pavilion with a thin flat roof overhang and a reflecting pool in the foreground",
    },
    gallery: [
      {
        layout: "offset",
        side: "right",
        caption: "At sunset the pool terrace becomes the pavilion's main room.",
        image: {
          src: ridge02,
          alt: "Timber deck and pool overlooking hills at sunset beneath a cantilevered roof",
        },
      },
      {
        layout: "pair",
        images: [
          {
            src: ridge03,
            alt: "Lounge with glazed walls, a timber ceiling and a low leather sofa",
          },
          {
            src: ridge04,
            alt: "Glazed stair hall with a floating timber stair looking onto the pool terrace",
          },
        ],
      },
    ],
  },
  {
    slug: "dockside-loft",
    title: "Dockside Loft",
    category: "Renovation",
    location: "Copenhagen, Denmark",
    year: 2025,
    status: "In construction",
    area: "620 m²",
    client: "Creative agency",
    services: ["Renovation", "Spatial consulting", "Interior architecture"],
    materials: ["Reclaimed brick", "Steel", "Douglas fir", "Lime plaster"],
    summary:
      "The careful conversion of a harbourside brick warehouse into a studio, gallery and two lofts.",
    lede: "Renovation is an act of listening. We spent months on site before drawing a single new wall.",
    description: [
      "The 1890s warehouse had been subdivided and neglected for decades. Our first phase was purely investigative: mapping the original structure, testing the brickwork and identifying which later interventions to keep as part of the building's story.",
      "The new layout inserts a steel mezzanine and a timber-framed rooftop extension, leaving the brick shell and timber beams exposed. Services run visibly along the ceilings, making the building's working parts legible — and easy to adapt in the future.",
    ],
    cover: {
      src: dockside01,
      alt: "Industrial loft with exposed brick, steel mezzanine and a long dining table",
    },
    gallery: [
      {
        layout: "offset",
        side: "left",
        caption:
          "Investigation on site: original brickwork exposed and propped before structural repairs.",
        image: {
          src: dockside02,
          alt: "Renovation in progress with exposed brick walls and timber props",
        },
      },
      {
        layout: "pair",
        images: [
          {
            src: dockside03,
            alt: "Converted loft workspace with exposed services, pendant lights and a patterned rug",
          },
          {
            src: dockside04,
            alt: "Bright empty room with timber floor and glazed doors awaiting fit-out",
          },
        ],
      },
      {
        layout: "offset",
        side: "right",
        caption: "The timber-framed rooftop extension under construction.",
        image: {
          src: dockside05,
          alt: "Timber frame structure under construction against a blue sky",
        },
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

/**
 * Related projects: same category first, then the next projects in
 * portfolio order, so every project always has a full set of suggestions.
 */
export function getRelatedProjects(slug: string, count = 3): Project[] {
  const current = getProject(slug);
  if (!current) return [];
  const others = projects.filter((project) => project.slug !== slug);
  const sameCategory = others.filter((p) => p.category === current.category);
  const index = projects.findIndex((p) => p.slug === slug);
  const rest = [...projects.slice(index + 1), ...projects.slice(0, index)].filter(
    (p) => p.slug !== slug && !sameCategory.includes(p),
  );
  return [...sameCategory, ...rest].slice(0, count);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const total = projects.length;
  return {
    previous: projects[(index - 1 + total) % total],
    next: projects[(index + 1) % total],
  };
}

export function categoryToParam(category: ProjectCategory): string {
  return category.toLowerCase();
}
