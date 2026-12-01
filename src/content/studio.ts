/** Studio philosophy and process content (fictional studio). */

export const principles = [
  {
    title: "Place before form",
    text: "Every project begins with a close reading of its setting — light, topography, climate, neighbours and history. Form follows from what we find.",
  },
  {
    title: "Material honesty",
    text: "We favour natural, durable materials used for what they are: timber that weathers, stone that wears, plaster that breathes.",
  },
  {
    title: "Quiet over loud",
    text: "We look for calm, proportion and restraint. Spaces that do not shout are the ones people return to and live in well.",
  },
  {
    title: "Built to last",
    text: "Longevity is our most important sustainability strategy: robust construction, adaptable plans and details that can be repaired.",
  },
] as const;

export const processSteps = [
  {
    index: "01",
    title: "Listen",
    duration: "2 – 4 weeks",
    text: "Conversations, site visits and research. We build a shared understanding of needs, ambitions, constraints and budget, and agree a clear written brief.",
  },
  {
    index: "02",
    title: "Explore",
    duration: "4 – 8 weeks",
    text: "Sketches, physical models and material studies test several directions. Together we choose one and refine it into a coherent concept.",
  },
  {
    index: "03",
    title: "Resolve",
    duration: "3 – 6 months",
    text: "The concept is developed into precise technical drawings and specifications, coordinated with engineers, consultants and planning authorities.",
  },
  {
    index: "04",
    title: "Build",
    duration: "Project dependent",
    text: "We remain closely involved on site, reviewing samples, answering questions and protecting the design intent through to handover.",
  },
] as const;
