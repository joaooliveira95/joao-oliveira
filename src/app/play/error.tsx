"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function PlayError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container>
      <div className="not-found">
        <div>
          <p className="page-kicker">Error</p>
          <h1 className="page-title">Something went wrong.</h1>
          <p className="lede">The page could not be loaded. You can try again.</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => reset()}>
              Try again
            </button>
            <Link className="btn btn-secondary" href="/">
              Back to portfolio
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
