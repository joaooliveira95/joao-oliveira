import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { Container } from "@/components/ui/container";
import { getFeaturedProjects } from "@/content/projects";

export function FeaturedWork() {
  const projects = getFeaturedProjects();

  return (
    <section id="work" className="section" aria-labelledby="selected-work">
      <Container>
        <div className="selected-work">
          <h2 id="selected-work" className="section-label">
            Selected work
          </h2>
          <div className="project-list">
            {projects.map((project, index) => (
              <article
                key={project.slug}
                className={`project-card${index % 2 === 1 ? " is-reversed" : ""}`}
              >
                <div className="project-copy">
                  <p className="project-index">
                    <span>{project.number}</span>
                    <span aria-hidden="true"> / </span>
                    <span>{project.industry}</span>
                  </p>
                  <h3 className="project-title">
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="serif-lede project-summary">{project.summary}</p>
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  className="project-media"
                  aria-label={`View the ${project.title} case study`}
                >
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 64rem) 46rem, 100vw"
                    className={`project-photo object-cover${project.cover.focus === "top" ? " object-top" : ""}`}
                  />
                  {project.phone ? (
                    <div className="phone">
                      <div className="phone-screen">
                        <Image
                          src={project.phone.src}
                          alt={project.phone.alt}
                          fill
                          sizes="180px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : null}
                </Link>

                <div className="project-foot">
                  <ul className="meta-row">
                    {project.categories.map((category) => (
                      <li key={category}>{category}</li>
                    ))}
                    {project.status === "concept" ? <li>Concept</li> : null}
                  </ul>
                  <Link className="text-link" href={`/work/${project.slug}`}>
                    Explore case study <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
