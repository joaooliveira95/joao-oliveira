import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { contactEmail } from "@/lib/site";

export function Contact() {
  const email = contactEmail();

  return (
    <section id="contact" className="contact reveal" aria-labelledby="contact-title">
      <Container>
        <div className="contact-grid">
          <div className="contact-intro">
            <SectionLabel tone="dark">Get in touch</SectionLabel>
            <h2 id="contact-title" className="contact-title">
              <span className="line">Let’s make</span>
              <span className="line">it happen.</span>
            </h2>
            <p className="contact-lede">
              Have something in mind? Tell me about it. I’d love to hear what you’re working on.
            </p>
            {email ? (
              <p className="contact-direct">
                <span>Prefer email?</span>
                <a className="contact-mail" href={`mailto:${email}`}>
                  {email}
                  <span aria-hidden="true">↗</span>
                </a>
              </p>
            ) : null}
            <figure className="contact-approval">
              <Image
                src="/images/lena/lena-photo.webp"
                alt="Lena lying down and looking toward the camera."
                width={989}
                height={1024}
                sizes="(min-width: 64rem) 340px, (min-width: 48rem) 168px, 128px"
                className="contact-approval-art"
              />
            </figure>
          </div>
          <div className="contact-panel">
            <ContactForm />
            <div className="contact-lena">
              <p className="lena-caption">Built with care. Supervised by Lena.</p>
              <Image
                src="/images/lena/sleeping-lena-light.webp"
                alt=""
                width={453}
                height={258}
                className="sleeping-lena"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
