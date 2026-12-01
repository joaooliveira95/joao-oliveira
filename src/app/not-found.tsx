import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Page not found — ${site.name}` },
  description: "This page is not part of João Oliveira’s website.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundView />
    </SiteShell>
  );
}
