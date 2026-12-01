import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function NotFoundView() {
  return (
    <Container>
      <div className="not-found">
        <Image
          src="/images/lena/confused-lena.webp"
          alt=""
          width={282}
          height={277}
          className="not-found-art"
          priority
        />
        <div>
          <p className="page-kicker">404</p>
          <h1 className="page-title">Well, this is awkward.</h1>
          <p className="lede">Looks like this page wandered off.</p>
          <p>
            <Link className="btn btn-primary" href="/">
              Back to home
            </Link>
          </p>
        </div>
      </div>
    </Container>
  );
}
