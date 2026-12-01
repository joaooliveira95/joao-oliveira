import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-bar">
        <p>© {site.year} {site.name}</p>
        <p>Independent developer and creative engineer · Portugal</p>
      </Container>
    </footer>
  );
}
