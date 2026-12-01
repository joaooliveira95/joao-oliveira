import { getImageProps } from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Highlight } from "@/components/ui/highlight";

const artworkAlt = "Illustration of Lena beside a laptop displaying the Titan Leça website.";

export function Hero() {
  const common = { alt: artworkAlt, quality: 75 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: "/images/hero/hero.webp",
    width: 1774,
    height: 887,
    sizes: "(min-width: 60rem) 78vw, 100vw",
  });
  const {
    props: { srcSet: mobile, ...mobileProps },
  } = getImageProps({
    ...common,
    src: "/images/hero/hero-mobile.webp",
    width: 1554,
    height: 851,
    sizes: "100vw",
    priority: true,
  });

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Independent developer & creative engineer</p>
            <h1 id="hero-title" className="display">
              <span className="line">Digital experiences.</span>
              <span className="line">
                Built with <Highlight>purpose</Highlight>.
              </span>
            </h1>
            <p className="lede">
              I help ambitious businesses turn ideas into beautiful, high-performing digital
              experiences.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/#work">
                Explore my work <Arrow />
              </ButtonLink>
              <ButtonLink href="/#contact" variant="secondary">
                Start a project
              </ButtonLink>
            </div>
          </div>

          <div className="hero-visual">
            <picture>
              <source media="(min-width: 48rem)" srcSet={desktop} sizes="(min-width: 60rem) 78vw, 100vw" />
              <img
                {...mobileProps}
                srcSet={mobile}
                alt={artworkAlt}
                className="hero-art"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>

          <p className="hero-meta">
            <span>Based in Portugal</span>
            <span aria-hidden="true">·</span>
            <span>Available worldwide</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
