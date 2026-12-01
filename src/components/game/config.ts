import type { ItemKind } from "@/components/game/types";

/**
 * Sprite asset configuration.
 *
 * Gameplay uses one side-view action pose. The current Lena set has no
 * separate ear, mouth, or limb frames, so ears are not animated — idle life
 * is a slight whole-sprite bob instead. Drop replacements in here; the game
 * reads paths, dimensions, facing, and the catch box from this object.
 *
 * `facing` is the direction the source artwork looks before any flip.
 * `hitbox` is a fraction of the drawn sprite in that source orientation,
 * measured from the top-left. The running pose faces left, and the head
 * occupies the left portion of the image.
 *
 * Intentionally unused in play:
 * - confused-lena.webp is a headshot with a question mark
 * - full-body-lena.webp is a standing portrait, a different silhouette from the run
 * - cookie-paw.webp is the consent illustration, not a single treat
 */
export const sprites = {
  player: {
    src: "/images/lena/active-lena.webp",
    width: 511,
    height: 258,
    facing: "left" as const,
    hitbox: { x: 0.02, y: 0.18, w: 0.5, h: 0.62 },
    ears: null,
  },
  intro: {
    src: "/images/lena/curious-lena.webp",
    width: 457,
    height: 312,
    alt: "Lena peeking over a line, ears up, eyeing the cookie stash.",
  },
  results: {
    happy: {
      src: "/images/lena/lena - ilustration - happy.png",
      width: 360,
      height: 316,
      alt: "Lena laughing with her eyes closed and her tongue out.",
    },
    sleepy: {
      src: "/images/lena/sleeping-lena.webp",
      width: 453,
      height: 258,
      alt: "Lena curled up asleep.",
    },
  },
} as const;

export type GameConfig = {
  duration: number;
  doubleDuration: number;
  grace: number;
  approachableSeconds: number;
  maxItems: number;
  playerCrossSeconds: number;
  pointerFollow: number;
  phraseLife: number;
  phraseGap: number;
  scores: Record<ItemKind, number>;
  probabilities: {
    bone: number;
    golden: number;
    broccoli: number;
    broccoliEarly: number;
  };
  fallSpeed: { start: number; end: number };
  spawnInterval: { start: number; end: number };
  cookiePhrases: readonly string[];
  phrases: Record<Exclude<ItemKind, "cookie">, string>;
};

export const gameConfig: GameConfig = {
  duration: 45,
  doubleDuration: 5,
  grace: 0.55,
  approachableSeconds: 8,
  maxItems: 6,
  playerCrossSeconds: 0.48,
  pointerFollow: 26,
  phraseLife: 1.15,
  phraseGap: 2.35,
  scores: {
    cookie: 10,
    bone: 50,
    broccoli: -20,
    golden: 10,
  },
  probabilities: {
    bone: 0.055,
    golden: 0.075,
    broccoli: 0.16,
    broccoliEarly: 0.07,
  },
  /** Fraction of the playing-field height covered per second. */
  fallSpeed: { start: 0.3, end: 0.74 },
  spawnInterval: { start: 1.12, end: 0.46 },
  cookiePhrases: ["Nom nom!", "Good girl!"],
  phrases: {
    bone: "Jackpot!",
    broccoli: "Absolutely not.",
    golden: "More cookies, please.",
  },
};

export const resultBands = [
  { below: 200, message: "Lena demands a second attempt.", mood: "sleepy" },
  { below: 420, message: "A respectable amount of cookies.", mood: "happy" },
  { below: 680, message: "An excellent day’s work.", mood: "happy" },
  { below: 920, message: "Professional cookie thief.", mood: "happy" },
  { below: Number.POSITIVE_INFINITY, message: "Lena regrets nothing.", mood: "happy" },
] as const;

export type ResultMood = (typeof resultBands)[number]["mood"];

export function resultFor(score: number): { message: string; mood: ResultMood } {
  const band = resultBands.find((entry) => score < entry.below) ?? resultBands[resultBands.length - 1];
  return { message: band.message, mood: band.mood };
}

export const storageKeys = {
  best: "lena-cookie-heist-best",
  sound: "lena-cookie-heist-sound",
} as const;
