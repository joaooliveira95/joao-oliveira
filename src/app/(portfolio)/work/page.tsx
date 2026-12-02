import Link from "next/link";
import { Container } from "@/components/ui/container";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Selected websites, product interfaces, and digital experiences designed and developed by João Oliveira.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <Container>
      <div className="page">
        <p className="page-kicker">Work</p>
        <h1 className="page-title">Selected projects.</h1>
        <p className="lede">
          Websites, product interfaces, and digital experiences. New work is added when it is ready
          to be shown.
        </p>
        <div className="work-list">
          {projects.map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`} className="work-item">
              <strong>{project.title}</strong>
              <span>{project.summary}</span>
              <span className="meta-row">
                {project.categories.join(" · ")}
                {project.year ? ` · ${project.year}` : ""}
                {project.status === "concept" ? " · Concept" : ""}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Container>
  );
}
