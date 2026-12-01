import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { Container } from "@/components/ui/container";
import { Highlight } from "@/components/ui/highlight";
import { SectionLabel } from "@/components/ui/section-label";
import { services } from "@/lib/profile";

export function Services() {
  return (
    <section id="services" className="section services reveal" aria-labelledby="services-title">
      <Container>
        <div className="services-intro">
          <SectionLabel>Services</SectionLabel>
          <h2 id="services-title" className="section-title">
            Built for your <Highlight>business</Highlight>.
          </h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article key={service.intent} className="service">
              <p className="service-index">{service.index}</p>
              <h3>{service.title}</h3>
              <p className="service-text">{service.text}</p>
              <Link className="service-link" href={`/?intent=${service.intent}#contact`}>
                <span className="sr-only">Start a {service.title} project</span>
                <Arrow />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
