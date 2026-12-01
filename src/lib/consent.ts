"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Consent = {
  version: 1;
  essential: true;
  optional: boolean;
};

const STORAGE_KEY = "joao-oliveira-cookie-consent";

type Snapshot = {
  ready: boolean;
  consent: Consent | null;
  preferencesOpen: boolean;
};

const serverSnapshot: Snapshot = {
  ready: false,
  consent: null,
  preferencesOpen: false,
};

let snapshot: Snapshot = serverSnapshot;
const listeners = new Set<() => void>();

function emit(next: Snapshot) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return serverSnapshot;
}

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent>;
    if (parsed.version !== 1 || parsed.essential !== true || typeof parsed.optional !== "boolean") {
      return null;
    }
    return { version: 1, essential: true, optional: parsed.optional };
  } catch {
    return null;
  }
}

export function saveConsent(optional: boolean) {
  const consent: Consent = { version: 1, essential: true, optional };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Private mode can block storage. The choice still applies for this visit.
  }
  emit({ ...snapshot, ready: true, consent, preferencesOpen: false });
}

export function openCookiePreferences() {
  emit({ ...snapshot, preferencesOpen: true });
}

export function closeCookiePreferences() {
  emit({ ...snapshot, preferencesOpen: false });
}

export function useCookieConsent() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (snapshot.ready) return;
    emit({ ...snapshot, ready: true, consent: readConsent() });
  }, []);

  return state;
}
