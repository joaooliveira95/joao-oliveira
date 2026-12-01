import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { profilePageJsonLd, site } from "@/lib/site";

export const metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <Hero />
      <FeaturedWork />
      <Services />
      <About />
      <Contact />
    </>
  );
}
