import type { Metadata } from "next";
import { site } from "@/lib/site";

const homeTitle = `${site.name} — ${site.role}`;

export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const absoluteTitle = title ? `${title} — ${site.name}` : homeTitle;

  return {
    title: { absolute: absoluteTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle,
      description,
      url: path,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle,
      description,
    },
  };
}
