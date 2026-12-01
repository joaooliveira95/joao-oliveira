"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { Arrow } from "@/components/ui/arrow";
import { navigation, site } from "@/lib/site";

function visibleFocusable(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((element) => {
    if (element.closest("[hidden]")) return false;
    const style = window.getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden";
  });
}

export function SiteHeader() {
  const pathname = usePathname();
  const panelId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const restoreFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState(pathname);
  const reduce = useReducedMotion();

  if (pathname !== path) {
    setPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const media = window.matchMedia("(min-width: 60rem)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const setCurrent = (id: string | null) => {
      header.querySelectorAll<HTMLElement>("[data-section]").forEach((link) => {
        const match = id !== null && link.dataset.section === id;
        if (match) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    if (pathname.startsWith("/work")) {
      setCurrent("work");
      return;
    }

    if (pathname !== "/") {
      setCurrent(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target instanceof HTMLElement) setCurrent(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    if (!header) return;

    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const panel = document.getElementById(panelId);
    const firstLink = panel?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        restoreFocus.current = true;
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = visibleFocusable(header);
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
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.documentElement.style.overflow = previousOverflow;
      if (restoreFocus.current) {
        header.querySelector<HTMLButtonElement>("[data-menu-button]")?.focus();
        restoreFocus.current = false;
      }
    };
  }, [open, panelId]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className="site-header" data-open={open ? "true" : "false"}>
      <div className="container header-bar">
        <Link href="/" className="logo" onClick={close}>
          <Image
            src="/images/lena/lena-mark.webp"
            alt=""
            width={136}
            height={144}
            className="logo-mark"
          />
          {site.mark}
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <Link href={item.href} data-section={item.id} prefetch={item.id === "play" ? false : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link className="btn btn-accent header-cta" href="/#contact" onClick={close}>
            Start a project <Arrow />
          </Link>

          <button
            type="button"
            className="menu-button"
            data-menu-button
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => {
              setOpen((value) => {
                const next = !value;
                restoreFocus.current = !next;
                return next;
              });
            }}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="menu-icon" data-open={open ? "true" : "false"} aria-hidden="true" />
          </button>
        </div>
      </div>

      <LazyMotion features={domAnimation}>
        <AnimatePresence>
          {open ? (
            <m.div
              id={panelId}
              className="mobile-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav aria-label="Mobile">
                <ul>
                  {navigation.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        data-section={item.id}
                        prefetch={item.id === "play" ? false : undefined}
                        onClick={close}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <Link className="btn btn-accent" href="/#contact" onClick={close}>
                Start a project <Arrow />
              </Link>
            </m.div>
          ) : null}
        </AnimatePresence>
      </LazyMotion>
    </header>
  );
}
