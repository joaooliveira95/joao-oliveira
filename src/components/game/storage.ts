import { storageKeys } from "@/components/game/config";

const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeStorage(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readBest() {
  try {
    const value = Number(localStorage.getItem(storageKeys.best));
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

export function writeBest(score: number) {
  try {
    localStorage.setItem(storageKeys.best, String(Math.floor(score)));
    emit();
  } catch {
    /* Private browsing can reject storage. The score still stands for this visit. */
  }
}

export function readSound() {
  try {
    const value = localStorage.getItem(storageKeys.sound);
    if (value == null) return true;
    return value === "on";
  } catch {
    return true;
  }
}

export function writeSound(on: boolean) {
  try {
    localStorage.setItem(storageKeys.sound, on ? "on" : "off");
    emit();
  } catch {
    /* Ignore storage failures. */
  }
}
