"use client";

import { Container } from "@/components/ui/container";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container>
      <div className="not-found">
        <p className="page-kicker">Error</p>
        <h1 className="page-title">Something went wrong.</h1>
        <p className="lede">The page could not be loaded. You can try again.</p>
        <button type="button" className="btn btn-primary" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </Container>
  );
}
