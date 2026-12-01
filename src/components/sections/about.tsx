import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { about, experience } from "@/lib/profile";

export function About() {
  return (
    <section id="about" className="section about-section reveal" aria-labelledby="about-title">
      <Container>
        <div className="about-grid">
          <div className="about-main">
            <div className="about-intro">
              <SectionLabel>About</SectionLabel>
              <h2 id="about-title" className="section-title">
                <span className="about-line">{about.headline[0]}</span>
                <span className="about-line">{about.headline[1]}</span>
              </h2>
            </div>

            <div className="portrait-wrap">
              <div className="portrait">
                <Image
                  src="/images/lena/me-and-lena.jpeg"
                  alt="João Oliveira crouching on a wooden dock with Lena, a caramel Portuguese Podengo."
                  fill
                  sizes="(min-width: 48rem) 40vw, 100vw"
                  className="portrait-photo"
                />
              </div>
              <p className="about-note">
                <span>
                  Me and Lena
                  <small>(my Head of QA)</small>
                </span>
                <Image src="/images/lena/paw.webp" alt="" width={127} height={111} className="about-paw" />
              </p>
            </div>

            <div className="about-copy">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="body">
                  {paragraph}
                </p>
              ))}
            </div>

            <div id="experience" className="experience">
              <h2 className="section-label">Experience</h2>
              <ul className="experience-list">
                {experience.map((company) => (
                  <li key={company.name}>
                    <span className={`wordmark wordmark-${company.mark}`}>{company.name}</span>
                  </li>
                ))}
              </ul>
              <details className="experience-note">
                <summary>
                  View full experience <Arrow />
                </summary>
                <p>
                  These companies are professional experience, not studio clients. Dates are not
                  listed yet. They will be added once they are confirmed.
                </p>
              </details>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
