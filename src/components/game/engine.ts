import { gameConfig, sprites, type GameConfig } from "@/components/game/config";
import type {
  Crumb,
  Facing,
  FallingItem,
  FrameInput,
  ItemKind,
  Rect,
  ScorePopup,
} from "@/components/game/types";

export type World = {
  status: "playing" | "finished";
  config: GameConfig;
  rng: () => number;
  reduceMotion: boolean;
  width: number;
  height: number;
  timeLeft: number;
  elapsed: number;
  score: number;
  cookies: number;
  best: number;
  isNewBest: boolean;
  multiplierLeft: number;
  playerX: number;
  playerSize: { width: number; height: number };
  groundY: number;
  facing: Facing;
  catchPulse: number;
  shake: number;
  items: FallingItem[];
  popups: ScorePopup[];
  particles: Crumb[];
  phrase: string;
  phraseLife: number;
  phraseCooldown: number;
  spawnIn: number;
  lastKind: ItemKind | null;
  zoneCounts: number[];
  recentZones: number[];
};

const ZONES = 5;
let nextId = 1;

function uid() {
  nextId += 1;
  return nextId;
}

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function smooth(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export function layoutPlayer(width: number, height: number) {
  const aspect = sprites.player.width / sprites.player.height;
  let spriteH = clamp(height * 0.205, 68, 118);
  let spriteW = spriteH * aspect;
  const maxW = width * (width < 460 ? 0.52 : 0.44);
  if (spriteW > maxW) {
    spriteW = maxW;
    spriteH = spriteW / aspect;
  }
  const groundY = height - clamp(height * 0.07, 16, 36);
  return { width: spriteW, height: spriteH, groundY };
}

export function createWorld(options: {
  width: number;
  height: number;
  best?: number;
  rng?: () => number;
  config?: GameConfig;
  reduceMotion?: boolean;
}): World {
  const width = Math.max(1, options.width);
  const height = Math.max(1, options.height);
  const player = layoutPlayer(width, height);
  const config = options.config ?? gameConfig;

  return {
    status: "playing",
    config,
    rng: options.rng ?? Math.random,
    reduceMotion: options.reduceMotion ?? false,
    width,
    height,
    timeLeft: config.duration,
    elapsed: 0,
    score: 0,
    cookies: 0,
    best: Math.max(0, options.best ?? 0),
    isNewBest: false,
    multiplierLeft: 0,
    playerX: width / 2,
    playerSize: { width: player.width, height: player.height },
    groundY: player.groundY,
    facing: "right",
    catchPulse: 0,
    shake: 0,
    items: [],
    popups: [],
    particles: [],
    phrase: "",
    phraseLife: 0,
    phraseCooldown: 0,
    spawnIn: config.grace,
    lastKind: null,
    zoneCounts: Array.from({ length: ZONES }, () => 0),
    recentZones: [],
  };
}

export function resizeWorld(world: World, width: number, height: number) {
  if (width < 2 || height < 2) return;
  if (Math.abs(width - world.width) < 0.5 && Math.abs(height - world.height) < 0.5) return;

  const sx = width / world.width;
  const sy = height / world.height;
  world.width = width;
  world.height = height;
  const player = layoutPlayer(width, height);
  world.playerSize = { width: player.width, height: player.height };
  world.groundY = player.groundY;
  world.playerX *= sx;
  for (const item of world.items) {
    item.x *= sx;
    item.y *= sy;
    item.r = itemRadius(world, item.kind);
  }
  for (const popup of world.popups) {
    popup.x *= sx;
    popup.y *= sy;
  }
  containPlayer(world);
}

export function playerCatchBox(world: World): Rect {
  const { width, height } = world.playerSize;
  const left = world.playerX - width / 2;
  const top = world.groundY - height;
  const box = sprites.player.hitbox;
  const w = width * box.w;
  const h = height * box.h;
  const y = top + height * box.y;
  const x = world.facing === "left" ? left + width * box.x : left + width * (1 - box.x - box.w);
  return { x, y, w, h };
}

export function updateWorld(world: World, dt: number, input: FrameInput) {
  const caught: ItemKind[] = [];
  if (world.status !== "playing") return caught;

  const step = clamp(dt, 0, 0.05);
  world.elapsed += step;
  world.timeLeft -= step;
  if (world.timeLeft <= 0) {
    world.timeLeft = 0;
    finish(world);
    return caught;
  }

  movePlayer(world, step, input);
  moveItems(world, step, caught);
  world.multiplierLeft = Math.max(0, world.multiplierLeft - step);
  maybeSpawn(world, step);
  ageFlourishes(world, step);
  return caught;
}

function finish(world: World) {
  world.status = "finished";
  world.isNewBest = world.score > world.best && world.score > 0;
  if (world.isNewBest) world.best = world.score;
}

function movePlayer(world: World, dt: number, input: FrameInput) {
  if (input.axis !== 0) {
    const speed = world.width / world.config.playerCrossSeconds;
    world.playerX += input.axis * speed * dt;
    world.facing = input.axis < 0 ? "left" : "right";
  } else if (input.pointerSteer && input.pointerX != null) {
    const target = input.pointerX;
    const gain = 1 - Math.exp(-world.config.pointerFollow * dt);
    if (Math.abs(target - world.playerX) > 1.5) {
      world.facing = target < world.playerX ? "left" : "right";
    }
    world.playerX += (target - world.playerX) * gain;
  }
  containPlayer(world);
}

function containPlayer(world: World) {
  const half = world.playerSize.width / 2;
  world.playerX = clamp(world.playerX, half, Math.max(half, world.width - half));
}

function progress(world: World) {
  return smooth(1 - world.timeLeft / world.config.duration);
}

function fallFraction(world: World) {
  return lerp(world.config.fallSpeed.start, world.config.fallSpeed.end, progress(world));
}

function moveItems(world: World, dt: number, caught: ItemKind[]) {
  const fraction = fallFraction(world);
  const box = playerCatchBox(world);

  for (let index = world.items.length - 1; index >= 0; index -= 1) {
    const item = world.items[index];
    const previousY = item.y;
    item.vy = fraction * world.height * item.speedMul;
    item.y += item.vy * dt;
    item.angle += item.spin * dt;

    const midY = (previousY + item.y) / 2;
    if (circleHitsRect(item.x, item.y, item.r, box) || circleHitsRect(item.x, midY, item.r, box)) {
      world.items.splice(index, 1);
      resolveCatch(world, item);
      caught.push(item.kind);
      continue;
    }

    if (item.y - item.r > world.height + 12) world.items.splice(index, 1);
  }
}

function circleHitsRect(cx: number, cy: number, r: number, rect: Rect) {
  const x = clamp(cx, rect.x, rect.x + rect.w);
  const y = clamp(cy, rect.y, rect.y + rect.h);
  const dx = cx - x;
  const dy = cy - y;
  return dx * dx + dy * dy <= r * r;
}

function resolveCatch(world: World, item: FallingItem) {
  const config = world.config;
  let points = config.scores[item.kind];
  if (points > 0 && world.multiplierLeft > 0) points *= 2;
  if (item.kind === "golden") world.multiplierLeft = config.doubleDuration;

  world.score = Math.max(0, world.score + points);
  if (item.kind === "cookie" || item.kind === "golden") world.cookies += 1;
  world.lastKind = item.kind;

  if (item.kind === "broccoli") {
    world.shake = 1;
    say(world, config.phrases.broccoli, true);
  } else {
    world.catchPulse = 1;
    if (item.kind === "cookie") {
      if (world.phraseCooldown <= 0 && world.rng() < 0.42) {
        const line = config.cookiePhrases[Math.floor(world.rng() * config.cookiePhrases.length)] ?? "Nom nom!";
        say(world, line, false);
      }
    } else {
      say(world, config.phrases[item.kind], true);
    }
  }

  const popup = item.kind === "golden" ? "×2" : points > 0 ? `+${points}` : `−${Math.abs(points)}`;
  world.popups.push({
    id: uid(),
    x: item.x,
    y: Math.min(item.y, world.groundY - 28),
    text: popup,
    life: 0.85,
    maxLife: 0.85,
    vy: world.reduceMotion ? 0 : -34,
    negative: points < 0,
  });

  if (!world.reduceMotion) {
    if (item.kind === "cookie") burst(world, item.x, item.y, "crumb", 8);
    if (item.kind === "bone") burst(world, item.x, item.y, "gold", 14);
    if (item.kind === "golden") burst(world, item.x, item.y, "gold", 12);
  }
}

function say(world: World, text: string, force: boolean) {
  if (!force && world.phraseCooldown > 0) return;
  world.phrase = text;
  world.phraseLife = world.config.phraseLife;
  world.phraseCooldown = force ? 1.25 : world.config.phraseGap;
}

function burst(world: World, x: number, y: number, style: "crumb" | "gold", count: number) {
  for (let index = 0; index < count; index += 1) {
    const angle = world.rng() * Math.PI * 2;
    const speed = (style === "gold" ? 50 : 28) + world.rng() * (style === "gold" ? 110 : 80);
    const life = 0.38 + world.rng() * 0.28;
    world.particles.push({
      id: uid(),
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (style === "gold" ? 30 : 20),
      life,
      maxLife: life,
      size: (style === "gold" ? 2.2 : 1.5) + world.rng() * 2.2,
      style,
      rot: world.rng() * Math.PI,
      vr: (world.rng() - 0.5) * 9,
      tint: style === "gold" ? (world.rng() > 0.5 ? "#e2c27a" : "#f3e2b0") : world.rng() > 0.45 ? "#d8a77c" : "#f4eadc",
    });
  }
  if (world.particles.length > 96) world.particles.splice(0, world.particles.length - 96);
}

function maybeSpawn(world: World, dt: number) {
  world.spawnIn -= dt;
  if (world.spawnIn > 0) return;

  const spawned = trySpawn(world);
  const interval = lerp(world.config.spawnInterval.start, world.config.spawnInterval.end, progress(world));
  world.spawnIn = spawned ? interval * (0.86 + world.rng() * 0.28) : 0.18;
}

function trySpawn(world: World) {
  if (world.items.length >= world.config.maxItems) return false;
  const fraction = fallFraction(world);
  if (world.timeLeft < 0.78 / Math.max(fraction, 0.2)) return false;

  const kind = pickKind(world);
  const radius = itemRadius(world, kind);
  const zone = pickZone(world, radius);
  if (zone < 0) return false;

  world.zoneCounts[zone] += 1;
  world.recentZones.push(zone);
  if (world.recentZones.length > 4) world.recentZones.shift();

  const item: FallingItem = {
    id: uid(),
    kind,
    x: zoneX(world, zone, radius),
    y: -radius - 6,
    r: radius,
    speedMul: 0.9 + world.rng() * 0.18,
    spin: (world.rng() - 0.5) * (kind === "broccoli" ? 1.1 : 1.8),
    angle: world.rng() * Math.PI,
    vy: 0,
  };
  world.items.push(item);
  return true;
}

function pickKind(world: World): ItemKind {
  const elapsed = world.config.duration - world.timeLeft;
  const early = elapsed < world.config.approachableSeconds;
  let bone = early ? world.config.probabilities.bone * 0.2 : world.config.probabilities.bone;
  const golden = elapsed < 5 ? 0 : world.config.probabilities.golden;
  let broccoli = early ? world.config.probabilities.broccoliEarly : world.config.probabilities.broccoli;

  if (world.items.some((item) => item.kind === "bone")) bone = 0;
  if (world.items.filter((item) => item.kind === "broccoli").length >= 2) broccoli = 0;
  if (world.lastKind === "broccoli") broccoli *= 0.3;

  const roll = world.rng();
  if (roll < bone) return "bone";
  if (roll < bone + golden) return "golden";
  if (roll < bone + golden + broccoli) return "broccoli";
  return "cookie";
}

function pickZone(world: World, radius: number) {
  const last = world.recentZones.length ? world.recentZones[world.recentZones.length - 1] : -1;
  let choice = -1;
  let best = Infinity;

  for (let zone = 0; zone < ZONES; zone += 1) {
    if (zone === last || zoneBlocked(world, zone, radius)) continue;
    const score = world.zoneCounts[zone] + world.rng() * 0.45;
    if (score < best) {
      best = score;
      choice = zone;
    }
  }

  return choice;
}

function zoneBlocked(world: World, zone: number, radius: number) {
  const { start, size } = zoneSpan(world.width, radius, zone);
  return world.items.some((item) => item.y < world.height * 0.4 && item.x >= start && item.x < start + size);
}

function zoneX(world: World, zone: number, radius: number) {
  const { start, size } = zoneSpan(world.width, radius, zone);
  const pad = size * 0.14;
  return start + pad + world.rng() * Math.max(1, size - pad * 2);
}

function zoneSpan(width: number, radius: number, zone: number) {
  const min = radius + 8;
  const max = Math.max(min + ZONES, width - radius - 8);
  const size = (max - min) / ZONES;
  return { start: min + zone * size, size };
}

function itemRadius(world: World, kind: ItemKind) {
  const base = clamp(world.width * 0.04, 14, 24);
  if (kind === "bone") return base * 1.15;
  if (kind === "broccoli") return base * 1.06;
  return base;
}

function ageFlourishes(world: World, dt: number) {
  world.catchPulse = Math.max(0, world.catchPulse - dt / 0.22);
  world.shake = Math.max(0, world.shake - dt / 0.32);
  world.phraseLife = Math.max(0, world.phraseLife - dt);
  world.phraseCooldown = Math.max(0, world.phraseCooldown - dt);
  if (world.phraseLife <= 0) world.phrase = "";

  for (const popup of world.popups) {
    popup.life -= dt;
    popup.y += popup.vy * dt;
  }
  world.popups = world.popups.filter((popup) => popup.life > 0);

  for (const crumb of world.particles) {
    crumb.life -= dt;
    crumb.vy += (crumb.style === "gold" ? 70 : 260) * dt;
    crumb.x += crumb.vx * dt;
    crumb.y += crumb.vy * dt;
    crumb.rot += crumb.vr * dt;
  }
  world.particles = world.particles.filter((crumb) => crumb.life > 0);
}
