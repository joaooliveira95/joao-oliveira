import type { ComponentType } from "react";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  focus?: "top" | "center";
};

export type ProjectProduct = {
  name: string;
  description: string;
  href?: string;
  image: ProjectImage;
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
  role?: string;
  focus?: string;
  contribution?: string;
  pointsTitle?: string;
  galleryNote?: string;
  cover: ProjectImage;
  phone?: ProjectImage;
  hero: ProjectImage;
  gallery: ProjectImage[];
  products?: readonly ProjectProduct[];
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
  {
    slug: "polkastarter",
    number: "03",
    title: "Polkastarter",
    industry: "Web3 · Product Engineering",
    summary:
      "Building the frontend foundations of a Web3 platform, from its architecture and component library to the complete application experience.",
    categories: ["Web3", "Product Engineering"],
    liveUrl: "https://polkastarter.com/",
    featured: true,
    status: "completed",
    location: "",
    about:
      "Frontend architecture, a component library, and application development for the Polkastarter Web3 platform.",
    metaTitle: "Polkastarter — Frontend Architecture",
    metaDescription:
      "Lead frontend engineering for Polkastarter, from the application architecture and component library to the product experience of a Web3 platform.",
    role: "Lead Frontend Engineer",
    focus: "Frontend Architecture, Component Library & Application Development",
    contribution:
      "My work on Polkastarter went beyond implementing individual features. I established the frontend architecture, built its component library, and developed the core application experience, creating foundations that continue to underpin the platform as it evolves.",
    pointsTitle: "Engineering",
    galleryNote: "Current product interfaces shown. The platforms continue to evolve.",
    cover: {
      src: "/projects/polkastarter/marketplace.webp",
      alt: "Polkastarter marketplace. A collectibles hero, featured lootboxes, and a Hot Right Now listing of games.",
      width: 1440,
      height: 900,
      caption: "",
      focus: "top",
    },
    hero: {
      src: "/projects/polkastarter/marketplace.webp",
      alt: "Polkastarter marketplace. A collectibles hero, featured lootboxes, and a Hot Right Now listing of games.",
      width: 1440,
      height: 900,
      caption: "",
      focus: "top",
    },
    gallery: [
      {
        src: "/projects/polkastarter/projects.webp",
        alt: "Polkastarter projects listing, with upcoming project cards for OptionRoom, Friendly Giant AI, and MultichainZ.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
      {
        src: "/projects/polkastarter/project-detail.webp",
        alt: "OptionRoom project page on Polkastarter, with the project summary, fundraise goal, token price, and token sale panel.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
      {
        src: "/projects/polkastarter/lootboxes.webp",
        alt: "Polkastarter lootboxes page, showing featured packs with names and prices.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
      {
        src: "/projects/polkastarter/staking.webp",
        alt: "Polkastarter staking page, with a stake amount, Connect Wallet, and POLS Power tiers.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
    ],
    lede: "Building the frontend foundations of a Web3 platform, from its architecture and component library to the complete application experience.",
    overview:
      "Polkastarter is a public Web3 platform for discovering projects, a collectibles marketplace, and staking. The application covers project listings, project pages, marketplace interfaces, and staking.",
    points: [
      {
        label: "Frontend Architecture",
        text: "Established the foundational architecture of the application, providing a structured and maintainable base for ongoing product development.",
      },
      {
        label: "Component Library",
        text: "Built a reusable component library that supported consistency, scalability and efficient development across the platform.",
      },
      {
        label: "End-to-End Frontend Development",
        text: "Worked across the entire frontend application, implementing product interfaces and Web3 experiences.",
      },
    ],
  },
  {
    slug: "superseed",
    number: "04",
    title: "Superseed",
    industry: "DeFi · Product Ecosystem",
    summary:
      "Developing frontend experiences across an interconnected DeFi ecosystem, spanning financial products, markets, strategies and technical documentation.",
    categories: ["DeFi", "Product Ecosystem"],
    liveUrl: "https://superseed.xyz/",
    featured: true,
    status: "completed",
    location: "",
    about:
      "Frontend development across the Superseed product ecosystem, including strategies, markets, and documentation.",
    metaTitle: "Superseed — DeFi Product Ecosystem",
    metaDescription:
      "Frontend engineering across the Superseed DeFi ecosystem, spanning strategies, markets, suprUSD, and product interfaces.",
    role: "Frontend Engineer",
    focus: "Multi-product Frontend Development",
    contribution:
      "My work on Superseed extended across its entire product ecosystem. I developed frontend experiences across multiple interconnected applications, helping translate complex decentralized finance functionality into intuitive and cohesive user interfaces.",
    pointsTitle: "Engineering",
    galleryNote: "Current product interfaces shown. The platforms continue to evolve.",
    cover: {
      src: "/projects/superseed/strategies.webp",
      alt: "Super Strategies application, with a table of strategies, assets, APY, TVL, ratings, and protocols.",
      width: 1440,
      height: 900,
      caption: "",
      focus: "top",
    },
    hero: {
      src: "/projects/superseed/strategies.webp",
      alt: "Super Strategies application, with a table of strategies, assets, APY, TVL, ratings, and protocols.",
      width: 1440,
      height: 900,
      caption: "",
      focus: "top",
    },
    gallery: [
      {
        src: "/projects/superseed/home.webp",
        alt: "Superseed homepage. The headline reads Earn More From Your Stablecoins.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
      {
        src: "/projects/superseed/super-market.webp",
        alt: "Super Market page. The headline reads A stables-focused money market for extended yield.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
      {
        src: "/projects/superseed/suprusd.webp",
        alt: "suprUSD page, introducing a yield-bearing stablecoin marked coming soon.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
      {
        src: "/projects/superseed/docs.webp",
        alt: "Superseed documentation site, open on the About Us page.",
        width: 1440,
        height: 900,
        caption: "",
        focus: "top",
      },
    ],
    products: [
      {
        name: "Superseed",
        description: "The main platform for earning, leveraging, and staying liquid across DeFi.",
        href: "https://superseed.xyz/",
        image: {
          src: "/projects/superseed/home.webp",
          alt: "Superseed homepage. The headline reads Earn More From Your Stablecoins.",
          width: 1440,
          height: 900,
          caption: "",
          focus: "top",
        },
      },
      {
        name: "Super Strategies",
        description: "The strategies application for exploring vaults, yield, ratings, and protocols.",
        href: "https://app.superseed.xyz/",
        image: {
          src: "/projects/superseed/strategies.webp",
          alt: "Super Strategies application, with a table of strategies, assets, APY, TVL, ratings, and protocols.",
          width: 1440,
          height: 900,
          caption: "",
          focus: "top",
        },
      },
      {
        name: "Super Market",
        description:
          "A stables-focused money market for extended yield. The public page introduces supply, borrowing, and composable positions.",
        href: "https://superseed.xyz/super-market",
        image: {
          src: "/projects/superseed/super-market.webp",
          alt: "Super Market page. The headline reads A stables-focused money market for extended yield.",
          width: 1440,
          height: 900,
          caption: "",
          focus: "top",
        },
      },
      {
        name: "suprUSD",
        description:
          "A yield-bearing stablecoin, redeemable 1:1. The public page currently marks it as coming soon.",
        href: "https://superseed.xyz/suprusd",
        image: {
          src: "/projects/superseed/suprusd.webp",
          alt: "suprUSD page, introducing a yield-bearing stablecoin marked coming soon.",
          width: 1440,
          height: 900,
          caption: "",
          focus: "top",
        },
      },
      {
        name: "Docs",
        description: "Technical documentation for the protocol, the token, and the chain.",
        href: "https://docs.superseed.xyz/",
        image: {
          src: "/projects/superseed/docs.webp",
          alt: "Superseed documentation site, open on the About Us page.",
          width: 1440,
          height: 900,
          caption: "",
          focus: "top",
        },
      },
    ],
    lede: "Developing frontend experiences across an interconnected DeFi ecosystem, spanning financial products, markets, strategies and technical documentation.",
    overview:
      "Superseed is a DeFi product ecosystem. The public surfaces span the main platform, Super Strategies, Super Market, suprUSD, and documentation.",
    points: [
      {
        label: "Multi-product Development",
        text: "Developed frontend experiences across multiple applications within the Superseed ecosystem.",
      },
      {
        label: "Complex Financial Interfaces",
        text: "Worked on interfaces that present decentralized finance functionality through accessible and intuitive user experiences.",
      },
      {
        label: "Cross-product Consistency",
        text: "Worked across the ecosystem, contributing to a cohesive experience between its different products.",
      },
    ],
  },
];

export type ProjectSlug = (typeof projects)[number]["slug"];

const content: Partial<Record<ProjectSlug, () => Promise<{ default: ComponentType }>>> = {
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
  const load = content[slug];
  if (!load) throw new Error(`No written case study for ${slug}`);
  return load();
}
