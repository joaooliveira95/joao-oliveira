import type { ComponentType } from "react";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  focus?: "top" | "center";
};

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  industry: string;
  summary: string;
  categories: string[];
  year?: string;
  liveUrl?: string;
  featured: boolean;
  status: "concept" | "completed";
  location: string;
  about: string;
  metaTitle?: string;
  metaDescription?: string;
  cover: ProjectImage;
  phone?: ProjectImage;
  hero: ProjectImage;
  gallery: ProjectImage[];
  lede: string;
  overview: string;
  points: readonly { label: string; text: string }[];
};

export const projects: PortfolioProject[] = [
  {
    slug: "titan-leca",
    number: "01",
    title: "Titan Leça",
    industry: "Fitness & Wellness",
    summary: "A modern digital experience built around movement, health and community.",
    categories: ["Web Design", "Development"],
    year: "2026",
    liveUrl: "https://titan-leca.vercel.app/",
    featured: true,
    status: "completed",
    location: "Leça da Palmeira, Matosinhos, Portugal",
    about: "A website for Titan Leça, a fitness studio in Leça da Palmeira, Portugal.",
    cover: {
      src: "/images/titan-leca/studio.webp",
      alt: "A group training session inside the Titan Leça studio, with coaches and people exercising on the floor.",
      width: 1600,
      height: 1067,
      caption: "The studio, photographed for the Titan Leça website.",
    },
    phone: {
      src: "/images/titan-leca/home-mobile.jpg",
      alt: "Titan Leça homepage on a phone. The headline reads Movimento com saúde, above a photograph of the Leça da Palmeira coast.",
      width: 390,
      height: 844,
      caption: "Homepage on a phone, captured from the live website.",
    },
    hero: {
      src: "/images/titan-leca/home-desktop.jpg",
      alt: "Titan Leça homepage on a desktop screen. The headline reads Movimento com saúde, beside a black-and-white photograph of people training on the coast at Leça da Palmeira.",
      width: 1440,
      height: 900,
      caption: "Homepage, captured from the live website.",
      focus: "top",
    },
    gallery: [
      {
        src: "/images/titan-leca/services-desktop.jpg",
        alt: "Titan Leça services section, titled Treino à tua medida, showing individual training, duo or trio sessions, and group classes.",
        width: 1440,
        height: 900,
        caption: "Services section, captured from the live website.",
        focus: "top",
      },
      {
        src: "/images/titan-leca/individual.webp",
        alt: "A coach guiding a client through a cable exercise at Titan Leça. Photograph used on the studio website.",
        width: 1200,
        height: 1500,
        caption: "Photography from the Titan Leça website.",
      },
      {
        src: "/images/titan-leca/home-mobile.jpg",
        alt: "Titan Leça homepage on a phone. The headline reads Movimento com saúde, above a photograph of the Leça da Palmeira coast.",
        width: 390,
        height: 844,
        caption: "Homepage on a phone, captured from the live website.",
        focus: "top",
      },
      {
        src: "/images/titan-leca/studio.webp",
        alt: "A group training session inside the Titan Leça studio, with coaches and people exercising on the floor.",
        width: 1600,
        height: 1067,
        caption: "The studio, photographed for the Titan Leça website.",
      },
    ],
    lede: "A fresh digital identity for a fitness studio rooted in movement, wellbeing and community.",
    overview:
      "Titan Leça is a fitness studio in Leça da Palmeira. The website is one Portuguese page built around “Movimento com saúde,” with photography of the coast, coaching, and the room, and three ways to train: individual, duo or trio, and group classes. A film of the space can play, and it stays still when reduced motion or data saver is on.",
    points: [
      {
        label: "Design",
        text: "Photography-led layouts for the coast, coaching, and the three ways to train.",
      },
      {
        label: "Experience",
        text: "One page for a phone and a wide screen, with a skip link and labelled navigation.",
      },
      {
        label: "Development",
        text: "A custom site, with a studio film that stays still for reduced motion and data saver.",
      },
    ],
  },
  {
    slug: "knaipa",
    number: "02",
    title: "KNAIPA",
    industry: "Hospitality & Gastronomy",
    summary: "A distinctive digital experience inspired by the sea, local culture and good food.",
    categories: ["Web Design", "Creative Development"],
    featured: true,
    status: "concept",
    location: "Leça da Palmeira, Portugal",
    about:
      "A restaurant website concept for KNAIPA in Leça da Palmeira, inspired by Portuguese coastal culture.",
    metaTitle: "KNAIPA — Restaurant Website Concept",
    metaDescription:
      "A restaurant website concept inspired by Portuguese coastal culture, combining nautical visual identity with modern web design.",
    cover: {
      src: "/projects/knaipa/harbor-leca.webp",
      alt: "Fishing boats in warm evening light on the water at the Leça da Palmeira breakwater, with a stone harbor wall behind them.",
      width: 1600,
      height: 1067,
      caption:
        "Reference photograph of the Leça da Palmeira breakwater. José Moutinho, CC BY 2.0. Not a photograph of the restaurant.",
    },
    hero: {
      src: "/projects/knaipa/harbor-leca.webp",
      alt: "Fishing boats in warm evening light on the water at the Leça da Palmeira breakwater, with a stone harbor wall behind them.",
      width: 1600,
      height: 1067,
      caption:
        "Reference photograph of the Leça da Palmeira breakwater. José Moutinho, CC BY 2.0. Not a photograph of the restaurant.",
    },
    gallery: [
      {
        src: "/projects/knaipa/harbor-day.webp",
        alt: "Small fishing boats on calm blue water in front of the stone breakwater at Foz, near Leça da Palmeira.",
        width: 1600,
        height: 1067,
        caption:
          "Reference photograph of the harbor in daylight. José Moutinho, CC BY 2.0. Not a photograph of the restaurant.",
      },
      {
        src: "/projects/knaipa/sardines-detail.webp",
        alt: "A close view of sardines on a charcoal grill, with silver skin and grill marks.",
        width: 1200,
        height: 1500,
        caption:
          "Reference photograph of sardines on the grill. Joseolgon, CC BY-SA 4.0. Not a photograph of a KNAIPA dish.",
      },
      {
        src: "/projects/knaipa/fishing-boat.webp",
        alt: "A small blue fishing boat named Lobo do Mar, moored beside a quay with gulls on the stones.",
        width: 1000,
        height: 1249,
        caption:
          "Reference photograph of a fishing boat. José Moutinho, CC BY 2.0. Not a photograph of the restaurant.",
      },
    ],
    lede: "A distinctive digital experience inspired by the sea, local character and great food.",
    overview:
      "KNAIPA is a restaurant in Leça da Palmeira, presented here as a website concept. The direction starts with the coast — fishing boats, the harbor, and sardines cooked simply — in an editorial layout of navy, weathered wood, and sand. The page is meant to explain the restaurant, show the menu, locate Leça da Palmeira, and make contact easy.",
    points: [
      {
        label: "Direction",
        text: "The harbor, the boats, and simply cooked fish set the tone.",
      },
      {
        label: "Identity",
        text: "Navy water, weathered wood, and sand, set in an editorial layout.",
      },
      {
        label: "Structure",
        text: "A clear path through the restaurant, the menu, Leça da Palmeira, and contact.",
      },
    ],
  },
];

export type ProjectSlug = (typeof projects)[number]["slug"];

const content: Record<ProjectSlug, () => Promise<{ default: ComponentType }>> = {
  "titan-leca": () => import("./titan-leca.mdx"),
  knaipa: () => import("./knaipa.mdx"),
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function loadProjectContent(slug: ProjectSlug) {
  return content[slug]();
}
