import Image from "next/image";

export function CuriousLena() {
  return (
    <div className="lena lena-curious" aria-hidden="true">
      <Image
        src="/images/lena/curious-lena.webp"
        alt=""
        width={457}
        height={312}
        sizes="(min-width: 60rem) 188px, 116px"
        loading="eager"
        decoding="async"
        className="lena-art"
      />
    </div>
  );
}
