"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  closeCookiePreferences,
  openCookiePreferences,
  saveConsent,
  useCookieConsent,
  type Consent,
} from "@/lib/consent";

export function CookieConsent() {
  const { ready, consent, preferencesOpen } = useCookieConsent();
  const showBanner = ready && consent === null && !preferencesOpen;

  return (
    <>
      {showBanner ? <CookieBanner /> : null}
      {preferencesOpen ? <CookiePreferences consent={consent} /> : null}
    </>
  );
}

export function CookieSettingsButton() {
  return (
    <button type="button" className="cookie-settings" onClick={openCookiePreferences}>
      Cookie preferences
    </button>
  );
}

function PawCookie() {
  return (
    <img
      src="/images/lena/cookie-paw.webp"
      alt=""
      width={480}
      height={480}
      decoding="async"
      className="cookie-art"
    />
  );
}

function CookieBanner() {
  const titleId = useId();

  return (
    <aside className="cookie-banner" role="dialog" aria-labelledby={titleId}>
      <div className="cookie-banner-top">
        <PawCookie />
        <div>
          <h2 id={titleId} className="cookie-title">
            Lena sniffed out some cookies.
          </h2>
          <p className="cookie-copy">
            She loves them. This website uses them. You’re in charge of which ones we keep.
          </p>
        </div>
      </div>
      <div className="cookie-actions">
        <button type="button" className="btn btn-accent cookie-btn" onClick={() => saveConsent(true)}>
          Accept all
        </button>
        <button type="button" className="btn btn-secondary cookie-btn" onClick={() => saveConsent(false)}>
          Essential only
        </button>
      </div>
      <button type="button" className="cookie-link" onClick={openCookiePreferences}>
        Cookie preferences
      </button>
    </aside>
  );
}

function CookiePreferences({ consent }: { consent: Consent | null }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [optional, setOptional] = useState(consent?.optional ?? false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.activeElement;
    const returnFocus =
      previous instanceof HTMLElement && previous.matches("button, a[href], input, select, textarea")
        ? previous
        : null;
    closeRef.current?.focus();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeCookiePreferences();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled])")];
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
      document.documentElement.style.overflow = overflow;
      returnFocus?.focus();
    };
  }, []);

  return (
    <div className="cookie-backdrop" onClick={closeCookiePreferences}>
      <div
        ref={dialogRef}
        className="cookie-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cookie-dialog-head">
          <h2 id={titleId} className="cookie-title">
            Cookie preferences
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="cookie-close"
            aria-label="Close cookie preferences"
            onClick={closeCookiePreferences}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className="cookie-copy">
          Essential storage keeps this choice on your browser. Nothing else is set unless you allow it.
        </p>
        <ul className="cookie-choices">
          <li>
            <label className="cookie-choice">
              <input type="checkbox" checked disabled />
              <span>
                <strong>Essential</strong>
                <small>Required. Remembers what you decide here.</small>
              </span>
            </label>
          </li>
          <li>
            <label className="cookie-choice">
              <input type="checkbox" checked={optional} onChange={(event) => setOptional(event.target.checked)} />
              <span>
                <strong>Optional</strong>
                <small>Analytics and marketing. None are in use today.</small>
              </span>
            </label>
          </li>
        </ul>
        <button type="button" className="btn btn-accent cookie-btn cookie-save" onClick={() => saveConsent(optional)}>
          Save preferences
        </button>
      </div>
    </div>
  );
}
