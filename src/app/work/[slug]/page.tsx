import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  getProject,
  projects,
  type PortfolioProject,
  type ProjectImage,
} from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { getSiteUrl, personId } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.metaTitle ?? `${project.title} case study`,
    description: project.metaDescription ?? project.lede,
    path: `/work/${project.slug}`,
  });
}

function nextProject(project: PortfolioProject) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  return projects[(index + 1) % projects.length];
}

function Shot({
  image,
  sizes,
  variant,
  priority = false,
  alt,
}: {
  image: ProjectImage;
  sizes: string;
  variant: "hero" | "lead" | "photo" | "phone" | "atmosphere" | "next";
  priority?: boolean;
  alt?: string;
}) {
  const screen = image.focus === "top";
  return (
    <div className={`case-frame is-${variant}${screen ? " is-screen" : ""}`}>
      <Image
        src={image.src}
        alt={alt ?? image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={screen ? "object-contain object-top" : "object-cover object-center"}
      />
    </div>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const upcoming = nextProject(project);
  const [lead, detail, mobile, closing] = project.gallery;
  const origin = getSiteUrl();

  return (
    <Container>
      <article className="case">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            headline: project.lede,
            url: `${origin}/work/${project.slug}`,
            inLanguage: "en",
            about: project.about,
            creator: { "@id": personId(origin) },
            ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
            ...(project.status === "concept" ? { creativeWorkStatus: "Concept" } : {}),
          }}
        />

        <header className="case-hero">
          <div className="case-intro">
            <p className="page-kicker">
              {project.number} · {project.industry}
            </p>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-dek">{project.lede}</p>
            <p className="case-meta">
              {project.categories.join(" · ")}
              {project.year ? ` / ${project.year}` : ""}
              {!project.year && project.status === "concept" ? " / Concept" : ""}
            </p>
            {project.liveUrl ? (
              <div className="case-actions">
                <ButtonLink href={project.liveUrl} variant="accent">
                  Visit live website <Arrow />
                </ButtonLink>
              </div>
            ) : null}
          </div>
          <Shot image={project.hero} variant="hero" priority sizes="(min-width: 75rem) 40rem, 100vw" />
        </header>

        <section className="case-overview" aria-labelledby="project-overview">
          <h2 id="project-overview" className="section-label">
            The project
          </h2>
          <p className="case-overview-copy">{project.overview}</p>
        </section>

        <section className="case-showcase" aria-label="Project visuals">
          {lead ? <Shot image={lead} variant="lead" sizes="(min-width: 75rem) 72rem, 100vw" /> : null}
          {detail || mobile ? (
            <div className={`case-split${mobile?.focus === "top" ? " has-phone" : ""}`}>
              {detail ? (
                <Shot image={detail} variant="photo" sizes="(min-width: 48rem) 36rem, 100vw" />
              ) : null}
              {mobile ? (
                <Shot
                  image={mobile}
                  variant={mobile.focus === "top" ? "phone" : "photo"}
                  sizes="(min-width: 48rem) 24rem, 80vw"
                />
              ) : null}
            </div>
          ) : null}
          {closing ? (
            <Shot image={closing} variant="atmosphere" sizes="(min-width: 75rem) 48rem, 100vw" />
          ) : null}
        </section>

        <section className="case-craft" aria-labelledby="project-craft">
          <h2 id="project-craft" className="section-label">
            Design and development
          </h2>
          <ul className="case-points">
            {project.points.map((point) => (
              <li key={point.label}>
                <h3>{point.label}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-next" aria-labelledby="next-project">
          <Link href={`/work/${upcoming.slug}`} className="case-next-link">
            <span className="case-next-copy">
              <h2 id="next-project" className="section-label">
                Next project
              </h2>
              <span className="case-next-title">
                {upcoming.title} <Arrow />
              </span>
            </span>
            <Shot image={upcoming.cover} variant="next" alt="" sizes="(min-width: 48rem) 32rem, 100vw" />
          </Link>
        </section>
      </article>
    </Container>
  );
}
