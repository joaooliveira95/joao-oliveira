"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ProjectImage, ProjectProduct } from "@/content/projects";

type TileShape = "landscape" | "portrait" | "square";

function tileShape(image: ProjectImage): TileShape {
  const ratio = image.width / image.height;
  if (ratio >= 1.15) return "landscape";
  if (ratio <= 0.92) return "portrait";
  return "square";
}

function tileSizes(shape: TileShape) {
  if (shape === "landscape") return "(min-width: 64rem) 62vw, 100vw";
  return "(min-width: 64rem) 32vw, 50vw";
}

export function CaseStudyGallery({ images, note }: { images: ProjectImage[]; note?: string }) {
  const slides = images.filter((image) => image.src);
  const [active, setActive] = useState<number | null>(null);
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  const changeIndex = useCallback((index: number) => {
    setActive(index);
  }, []);
  const close = useCallback(() => setActive(null), []);

  if (slides.length === 0) return null;

  return (
    <section className="case-showcase" aria-label="Project visuals">
      <div className="case-gallery" data-count={slides.length}>
        {slides.map((image, index) => {
          const shape = tileShape(image);
          return (
            <button
              key={image.src}
              type="button"
              className={`case-gallery-item is-${shape}`}
              aria-haspopup="dialog"
              aria-label={image.alt}
              onClick={(event) => {
                setTrigger(event.currentTarget);
                setActive(index);
              }}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes={tileSizes(shape)}
                className={`case-gallery-photo${image.focus === "top" ? " is-top" : ""}`}
              />
            </button>
          );
        })}
      </div>
      {note ? <p className="case-gallery-note">{note}</p> : null}
      {active !== null && slides[active] ? (
        <Lightbox
          slides={slides}
          index={active}
          onClose={close}
          onIndex={changeIndex}
          returnFocus={trigger}
        />
      ) : null}
    </section>
  );
}

export function ProductEcosystem({ products }: { products: readonly ProjectProduct[] }) {
  const slides = products.map((product) => product.image);
  const [active, setActive] = useState<number | null>(null);
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  const changeIndex = useCallback((index: number) => {
    setActive(index);
  }, []);
  const close = useCallback(() => setActive(null), []);

  return (
    <section className="case-ecosystem" aria-labelledby="ecosystem-title">
      <h2 id="ecosystem-title" className="section-label">
        One ecosystem. Multiple products.
      </h2>
      <ul className="ecosystem-grid">
        {products.map((product, index) => (
          <li key={product.name} className="ecosystem-card">
            <button
              type="button"
              className="ecosystem-shot"
              aria-haspopup="dialog"
              aria-label={product.image.alt}
              onClick={(event) => {
                setTrigger(event.currentTarget);
                setActive(index);
              }}
            >
              <Image
                src={product.image.src}
                alt=""
                fill
                sizes="(min-width: 48rem) 36rem, 100vw"
                className="case-gallery-photo is-top"
              />
            </button>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            {product.href ? (
              <a href={product.href} target="_blank" rel="noreferrer">
                Visit {product.name}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
      {active !== null && slides[active] ? (
        <Lightbox
          slides={slides}
          index={active}
          onClose={close}
          onIndex={changeIndex}
          returnFocus={trigger}
        />
      ) : null}
    </section>
  );
}

function Lightbox({
  slides,
  index,
  onClose,
  onIndex,
  returnFocus,
}: {
  slides: ProjectImage[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
  returnFocus: HTMLButtonElement | null;
}) {
  const titleId = useId();
  const countId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const ignoreClick = useRef(false);
  const indexRef = useRef(index);
  const totalRef = useRef(slides.length);
  useEffect(() => {
    indexRef.current = index;
    totalRef.current = slides.length;
  }, [index, slides.length]);
  const image = slides[index];
  const total = slides.length;
  const multiple = total > 1;

  const step = useCallback(
    (direction: 1 | -1) => {
      const count = totalRef.current;
      if (count < 2) return;
      onIndex((indexRef.current + direction + count) % count);
    },
    [onIndex],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    closeRef.current?.focus();

    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const inertTargets = [...document.body.children].filter(
      (node): node is HTMLElement => node instanceof HTMLElement && node !== dialog,
    );
    inertTargets.forEach((node) => node.setAttribute("inert", ""));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>("button:not([disabled])")].filter((element) => {
        const style = window.getComputedStyle(element);
        return style.display !== "none" && style.visibility !== "hidden";
      });
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
      inertTargets.forEach((node) => node.removeAttribute("inert"));
      returnFocus?.focus();
    };
  }, [onClose, returnFocus, step]);

  if (!image) return null;

  return createPortal(
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${titleId} ${countId}`}
      onClick={() => {
        if (ignoreClick.current) {
          ignoreClick.current = false;
          return;
        }
        onClose();
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse") return;
        if ((event.target as HTMLElement).closest("button")) return;
        swipe.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        const start = swipe.current;
        swipe.current = null;
        if (!start || event.pointerType === "mouse") return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
        ignoreClick.current = true;
        step(dx < 0 ? 1 : -1);
      }}
    >
      <h2 id={titleId} className="sr-only">
        {image.alt}
      </h2>
      <p className="sr-only" aria-live="polite">
        Image {index + 1} of {total}. {image.alt}
      </p>
      <button
        ref={closeRef}
        type="button"
        className="lightbox-close"
        aria-label="Close image"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
      >
        <span aria-hidden="true">×</span>
      </button>
      {multiple ? (
        <button
          type="button"
          className="lightbox-nav is-prev"
          aria-label="Previous image"
          onClick={(event) => {
            event.stopPropagation();
            step(-1);
          }}
        >
          <span aria-hidden="true">←</span>
        </button>
      ) : null}
      <div className="lightbox-stage">
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="lightbox-photo"
          draggable={false}
          onClick={(event) => event.stopPropagation()}
        />
      </div>
      {multiple ? (
        <button
          type="button"
          className="lightbox-nav is-next"
          aria-label="Next image"
          onClick={(event) => {
            event.stopPropagation();
            step(1);
          }}
        >
          <span aria-hidden="true">→</span>
        </button>
      ) : null}
      <div className="lightbox-meta">
        <p id={countId} className="lightbox-count">
          {index + 1} / {total}
        </p>
        {image.caption ? <p className="lightbox-caption">{image.caption}</p> : null}
      </div>
    </div>,
    document.body,
  );
}
