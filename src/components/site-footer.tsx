import Link from "next/link";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { Arrow } from "@/components/ui/arrow";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-bar">
        <p>© {site.year} {site.name}</p>
        <p>Independent developer and creative engineer · Portugal</p>
        <div className="footer-links">
          <Link href="/play" prefetch={false} className="footer-play">
            Play with Lena <Arrow />
          </Link>
          <CookieSettingsButton />
        </div>
      </Container>
    </footer>
  );
}
