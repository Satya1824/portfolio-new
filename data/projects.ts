// Every project here is sample data. Replace the fields and set `sample: false`
// (this removes the "Sample project" tag on the site).
export type Project = {
  slug: string;
  name: string;
  kind: "Website" | "Mobile app" | "Website and app";
  summary: string;
  sample: boolean;
  /** Screen background and drawing colour. */
  bg: string;
  fg: string;
  /** Drawing in a 100 x 100 box. */
  art: string;
  /** Present only for projects that get their own page. */
  caseStudy?: { problem: string; approach: string; result: string; stack: string[] };
};

export const projects: Project[] = [
  {
    slug: "rain-check", name: "Rain Check", kind: "Mobile app", sample: true,
    summary: "Warns you before the rain starts, street by street.",
    bg: "#134552", fg: "#A8D0C4",
    art: "M50 16 A38 38 0 0 1 88 54 L12 54 A38 38 0 0 1 50 16 Z M47 54 L53 54 L53 80 A10 10 0 0 1 33 80 L39 80 A4 4 0 0 0 47 80 Z",
    caseStudy: {
      problem: "City forecasts say whether it will rain today. They do not say whether it will rain on your walk home.",
      approach: "The app watches a single route instead of a whole city, and sends one notification only when leaving earlier would keep you dry.",
      result: "Replace this with what happened after launch.",
      stack: ["React Native", "Node.js", "PostgreSQL"],
    },
  },
  {
    slug: "night-bus", name: "Night Bus", kind: "Mobile app", sample: true,
    summary: "Live seats and stops for overnight bus routes.",
    bg: "#0C2530", fg: "#FFF1B0",
    art: "M14 26 L86 26 L86 72 L14 72 Z M20 34 L20 50 L38 50 L38 34 Z M42 34 L42 50 L60 50 L60 34 Z M64 34 L64 50 L80 50 L80 34 Z M22 74 A8 8 0 0 0 38 74 Z M62 74 A8 8 0 0 0 78 74 Z",
  },
  {
    slug: "kiln-house", name: "Kiln House", kind: "Website", sample: true,
    summary: "An online shop for a small pottery studio.",
    bg: "#DCE6B4", fg: "#B5482E",
    art: "M36 14 L64 14 L60 28 Q86 42 78 66 Q72 86 58 88 L42 88 Q28 86 22 66 Q14 42 40 28 Z",
    caseStudy: {
      problem: "The studio fires one batch a month, and every piece is different. A normal shop template treats them as stock.",
      approach: "The shop is organised around firings. Each batch opens on a date, sells through, and stays online as an archive.",
      result: "Replace this with what happened after launch.",
      stack: ["Next.js", "GSAP", "Stripe"],
    },
  },
  {
    slug: "open-court", name: "Open Court", kind: "Website", sample: true,
    summary: "Find a free court nearby and book it by the hour.",
    bg: "#2A7178", fg: "#FFF1B0",
    art: "M10 22 L90 22 L90 78 L10 78 Z M15 27 L15 73 L47 73 L47 27 Z M53 27 L53 73 L85 73 L85 27 Z",
  },
  {
    slug: "leaf-log", name: "Leaf Log", kind: "Website and app", sample: true,
    summary: "A plant diary that reminds you what needs water.",
    bg: "#A8D0C4", fg: "#134552",
    art: "M50 90 L46 90 L46 60 Q16 58 14 26 Q42 26 49 48 Q56 18 86 14 Q86 48 52 56 L50 90 Z",
    caseStudy: {
      problem: "Plant apps remind you on a schedule. Plants do not dry out on a schedule.",
      approach: "You log a photo and how the soil feels. The app learns the rhythm of each plant and shares it between phone and web.",
      result: "Replace this with what happened after launch.",
      stack: ["Next.js", "React Native", "Supabase"],
    },
  },
  {
    slug: "split-tab", name: "Split Tab", kind: "Mobile app", sample: true,
    summary: "Shares a restaurant bill fairly in a few taps.",
    bg: "#FFF1B0", fg: "#0C2530",
    art: "M46 14 A36 36 0 0 0 46 86 Z M56 14 A36 36 0 0 1 56 86 Z",
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
