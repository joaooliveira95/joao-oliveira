export type ItemKind = "cookie" | "bone" | "broccoli" | "golden";

export type Facing = "left" | "right";

export type FrameInput = {
  axis: -1 | 0 | 1;
  pointerX: number | null;
  pointerSteer: boolean;
};

export type FallingItem = {
  id: number;
  kind: ItemKind;
  x: number;
  y: number;
  r: number;
  speedMul: number;
  spin: number;
  angle: number;
  vy: number;
};

export type ScorePopup = {
  id: number;
  x: number;
  y: number;
  text: string;
  life: number;
  maxLife: number;
  vy: number;
  negative: boolean;
};

export type Crumb = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  style: "crumb" | "gold";
  rot: number;
  vr: number;
  tint: string;
};

export type Rect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type RoundSummary = {
  score: number;
  cookies: number;
  best: number;
  isNewBest: boolean;
};
