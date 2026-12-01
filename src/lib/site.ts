const LOCAL_SITE_URL = "http://localhost:3000";

export const site = {
  name: "João Oliveira",
  mark: "JOÃO OLIVEIRA",
  role: "Independent Developer & Creative Engineer",
  description:
    "João Oliveira is an independent developer and creative engineer in Portugal. He designs and builds premium websites and digital experiences for ambitious businesses.",
  locale: "en",
  location: "Portugal",
  availability: "Available worldwide",
  year: 2026,
} as const;

/**
 * Canonical origin for metadata, sitemap and robots.
 * Never falls back to a fake production domain.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) return configured;

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (process.env.VERCEL_ENV === "production" && productionHost) {
    return `https://${productionHost}`;
  }

  const vercelHost = process.env.VERCEL_URL?.trim();
  if (vercelHost) return `https://${vercelHost}`;

  return LOCAL_SITE_URL;
}

export const navigation = [
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/play", id: "play", label: "Play" },
] as const;

/** Inbox already configured for inquiries. Never invent a public address. */
export function contactEmail(): string | null {
  const value = process.env.CONTACT_TO_EMAIL?.trim() ?? "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null;
}

export function personId(origin = getSiteUrl()) {
  return `${origin}/#person`;
}

export function websiteId(origin = getSiteUrl()) {
  return `${origin}/#website`;
}

export function identityJsonLd() {
  const origin = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId(origin),
        name: site.name,
        jobTitle: site.role,
        url: origin,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressCountry: "PT",
        },
        knowsAbout: [
          "Web design",
          "Web development",
          "Frontend engineering",
          "Digital experiences",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId(origin),
        name: site.name,
        url: origin,
        description: site.description,
        inLanguage: site.locale,
        publisher: { "@id": personId(origin) },
      },
    ],
  };
}

export function profilePageJsonLd() {
  const origin = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${origin}/#profile`,
    url: origin,
    name: `${site.name} — ${site.role}`,
    description: site.description,
    inLanguage: site.locale,
    isPartOf: { "@id": websiteId(origin) },
    about: { "@id": personId(origin) },
    mainEntity: { "@id": personId(origin) },
  };
}
