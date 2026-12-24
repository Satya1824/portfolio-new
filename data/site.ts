// Placeholder contact details: replace the email and links before launch.
export const site = {
  name: "Satya Prakash",
  fullName: "Satya Prakash Sahoo",
  intro: "I build websites and mobile apps at Metaborong Technologies.",
  email: "hello@example.com",
  links: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
  ],
};

export type Chapter = {
  id: string;
  when: string;
  text: string;
  /** Colours of the scene while this chapter is on screen. */
  sky: string;
  ink: string;
  object: string;
  ground: string;
  groundInk: string;
  shade: string;
  /** Silhouette that rises on the horizon, drawn in a 120 x 120 box. */
  shape: string;
};

export const chapters: Chapter[] = [
  {
    id: "btech",
    when: "2021",
    text: "I start a BTech in Computer Science and Engineering.",
    sky: "#0C2530", ink: "#F9EFD0", object: "#2E7F86",
    ground: "#2B3520", groundInk: "#F9EFD0", shade: "#1E2616",
    shape: "M10 120 L10 112 L22 112 L22 58 L98 58 L98 112 L110 112 L110 120 Z",
  },
  {
    id: "freelance",
    when: "Freelance",
    text: "Between classes I take on freelance work, and learn what it means to deliver for a client.",
    sky: "#3F3B52", ink: "#F9EFD0", object: "#0A1D26",
    ground: "#4A5833", groundInk: "#F9EFD0", shade: "#3A4627",
    shape: "M4 120 L4 34 L116 34 L116 120 Z M14 56 L14 110 L58 110 L58 56 Z M68 56 L68 66 L106 66 L106 56 Z M68 76 L68 86 L96 86 L96 76 Z",
  },
  {
    id: "startup",
    when: "Startup",
    text: "We register a startup with the college entrepreneurship cell and deliver projects as a team.",
    sky: "#E0A48C", ink: "#0C2530", object: "#0C2530",
    ground: "#98A774", groundInk: "#0C2530", shade: "#7F8E5D",
    shape: "M54 120 L54 4 L62 4 L62 10 L112 28 L62 46 L62 120 Z M20 120 L20 88 L46 88 L46 120 Z M70 120 L70 74 L100 74 L100 120 Z",
  },
  {
    id: "internship",
    when: "Aug 2024",
    text: "I join Metaborong Technologies as an intern and stay for a full year, alongside my final year of college.",
    sky: "#EBBDA2", ink: "#0C2530", object: "#0C2530",
    ground: "#A3B180", groundInk: "#0C2530", shade: "#8A9868",
    shape: "M18 120 L18 26 L66 26 L66 56 L104 56 L104 120 Z M28 38 L28 50 L38 50 L38 38 Z M46 38 L46 50 L56 50 L56 38 Z M28 62 L28 74 L38 74 L38 62 Z M46 62 L46 74 L56 74 L56 62 Z M78 68 L78 80 L92 80 L92 68 Z",
  },
  {
    id: "metaborong",
    when: "Aug 2025",
    text: "Degree finished, I go full time at Metaborong as a software developer, building websites and mobile apps.",
    sky: "#F3D5B8", ink: "#0C2530", object: "#0C2530",
    ground: "#B8C497", groundInk: "#0C2530", shade: "#9EAB7C",
    shape: "M30 120 L30 10 Q30 0 40 0 L82 0 Q92 0 92 10 L92 120 Z M38 14 L38 96 L84 96 L84 14 Z M54 104 L54 110 L68 110 L68 104 Z",
  },
];
