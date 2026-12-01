import { sprites } from "@/components/game/config";
import type { World } from "@/components/game/engine";
import type { FallingItem, ItemKind } from "@/components/game/types";

export type TreatArt = Record<ItemKind, HTMLCanvasElement>;

export type SceneAssets = {
  lena: HTMLImageElement | null;
  treats: TreatArt;
};

const INK = "#2c2824";
const BAKE = 144;

export function createTreats(): TreatArt {
  return {
    cookie: bake((ctx, size) => drawCookie(ctx, size, false)),
    golden: bake((ctx, size) => drawCookie(ctx, size, true)),
    bone: bake((ctx, size) => drawBone(ctx, size, true)),
    broccoli: bake(drawBroccoli),
  };
}

export function loadLena() {
  const image = new Image();
  image.decoding = "async";
  image.src = sprites.player.src;
  return image;
}

export function drawWorld(ctx: CanvasRenderingContext2D, world: World, assets: SceneAssets, font: string) {
  ctx.clearRect(0, 0, world.width, world.height);
  drawGround(ctx, world);
  drawLena(ctx, world, assets.lena);
  for (const item of world.items) drawItem(ctx, world, item, assets.treats);
  drawParticles(ctx, world);
  drawPopups(ctx, world, font);
  if (world.multiplierLeft > 0) {
    ctx.fillStyle = "#b8753d";
    ctx.fillRect(0, 0, world.width, 2);
  }
}

function drawGround(ctx: CanvasRenderingContext2D, world: World) {
  ctx.save();
  ctx.fillStyle = "rgba(23, 23, 23, 0.07)";
  ctx.beginPath();
  ctx.ellipse(world.playerX, world.groundY - 1, world.playerSize.width * 0.26, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 23, 23, 0.18)";
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(16, world.groundY + 1);
  ctx.quadraticCurveTo(world.width * 0.45, world.groundY + 5, world.width - 16, world.groundY);
  ctx.stroke();
  ctx.restore();
}

function drawLena(ctx: CanvasRenderingContext2D, world: World, image: HTMLImageElement | null) {
  if (!image?.complete || image.naturalWidth === 0) return;
  const bob = world.reduceMotion ? 0 : Math.sin(world.elapsed * 2.25) * 2.3;
  const tilt = world.reduceMotion ? 0 : Math.sin(world.elapsed * 1.55) * 0.016;
  const shake = world.reduceMotion ? 0 : Math.sin(world.shake * 42) * 5.5 * world.shake;
  const pulse = world.catchPulse;
  const { width, height } = world.playerSize;
  const flip = world.facing === "right" ? -1 : 1;

  ctx.save();
  ctx.translate(world.playerX + shake, world.groundY + bob);
  ctx.rotate(tilt);
  ctx.scale(flip * (1 + pulse * 0.05), 1 - pulse * 0.075);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(image, -width / 2, -height, width, height);
  ctx.restore();
}

function drawItem(ctx: CanvasRenderingContext2D, world: World, item: FallingItem, treats: TreatArt) {
  const emphasis = item.kind === "bone" ? 1.42 : item.kind === "broccoli" ? 1.22 : 1;
  const size = item.r * 2.35 * emphasis;
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.angle);
  ctx.drawImage(treats[item.kind], -size / 2, -size / 2, size, size);
  if (!world.reduceMotion && (item.kind === "golden" || item.kind === "bone")) {
    const spark = 0.35 + Math.sin(world.elapsed * 6 + item.id) * 0.2;
    ctx.globalAlpha = spark;
    ctx.fillStyle = "#f6e7bf";
    star(ctx, size * 0.16, size * 0.34);
    ctx.fill();
  }
  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, world: World) {
  for (const crumb of world.particles) {
    const alpha = Math.max(0, crumb.life / crumb.maxLife);
    ctx.save();
    ctx.translate(crumb.x, crumb.y);
    ctx.rotate(crumb.rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = crumb.tint;
    if (crumb.style === "gold") {
      star(ctx, 0, 0, crumb.size);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, crumb.size, crumb.size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawPopups(ctx: CanvasRenderingContext2D, world: World, font: string) {
  ctx.save();
  ctx.font = `600 15px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const popup of world.popups) {
    ctx.globalAlpha = Math.max(0, Math.min(1, popup.life / popup.maxLife));
    ctx.fillStyle = popup.negative ? "#7a3b32" : "#965524";
    ctx.fillText(popup.text, popup.x, popup.y);
  }
  ctx.restore();
}

function bake(draw: (ctx: CanvasRenderingContext2D, size: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = BAKE;
  canvas.height = BAKE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.scale(BAKE / 96, BAKE / 96);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  draw(ctx, 96);
  return canvas;
}

function drawCookie(ctx: CanvasRenderingContext2D, size: number, golden: boolean) {
  const cx = size / 2;
  const cy = size / 2 + 1;
  blob(ctx, cx, cy, size * 0.34, golden ? 1.4 : 0.6);
  ctx.fillStyle = golden ? "#f0d48a" : "#e7c4a0";
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = golden ? "#965524" : INK;
  ctx.stroke();

  ctx.strokeStyle = golden ? "rgba(255, 248, 230, 0.8)" : "rgba(255, 250, 244, 0.7)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx - 6, cy - 8, size * 0.16, Math.PI * 1.1, Math.PI * 1.8);
  ctx.stroke();

  const chips = golden
    ? [
        [cx - 8, cy + 2, 3.2],
        [cx + 9, cy - 2, 2.8],
        [cx + 1, cy + 12, 3],
      ]
    : [
        [cx - 10, cy - 2, 4.1],
        [cx + 8, cy + 1, 3.6],
        [cx - 1, cy + 11, 3.3],
        [cx + 11, cy - 12, 2.7],
        [cx - 12, cy + 10, 2.5],
      ];
  ctx.fillStyle = golden ? "#c4844e" : "#6b442e";
  for (const [x, y, r] of chips) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.78, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  if (golden) {
    ctx.fillStyle = "#fff6dd";
    star(ctx, cx + 14, cy - 16, 4.2);
    ctx.fill();
  }
}

function drawBone(ctx: CanvasRenderingContext2D, size: number, golden: boolean) {
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(-0.6);
  ctx.fillStyle = golden ? "#e8c56b" : "#f4efe6";
  ctx.strokeStyle = golden ? "#8a5a28" : INK;
  ctx.lineWidth = 2.3;
  const length = size * 0.22;
  const shaft = size * 0.075;
  roundRect(ctx, -length, -shaft, length * 2, shaft * 2, shaft);
  ctx.fill();
  ctx.stroke();
  const knobs = [
    [-length, -shaft * 1.35],
    [-length, shaft * 1.35],
    [length, -shaft * 1.35],
    [length, shaft * 1.35],
  ];
  for (const [x, y] of knobs) {
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.085, size * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawBroccoli(ctx: CanvasRenderingContext2D, size: number) {
  const cx = size / 2;
  const cy = size / 2 + 6;
  ctx.fillStyle = "#6d7c52";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(cx - 5, cy + 2);
  ctx.quadraticCurveTo(cx - 7, cy + 16, cx - 8, cy + 24);
  ctx.lineTo(cx + 8, cy + 24);
  ctx.quadraticCurveTo(cx + 6, cy + 16, cx + 5, cy + 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const florets = [
    { x: 0, y: -6, r: 15, color: "#3e5840" },
    { x: -13, y: 2, r: 12, color: "#4a6548" },
    { x: 13, y: 3, r: 11.5, color: "#456246" },
    { x: -5, y: -16, r: 10, color: "#314833" },
    { x: 7, y: -14, r: 9, color: "#3a5340" },
  ];
  for (const floret of florets) {
    ctx.fillStyle = floret.color;
    ctx.beginPath();
    ctx.arc(cx + floret.x, cy + floret.y, floret.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function blob(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, seed: number) {
  const steps = 10;
  const points: Array<[number, number]> = [];
  for (let index = 0; index < steps; index += 1) {
    const angle = (index / steps) * Math.PI * 2 - Math.PI / 2;
    const wobble = 1 + 0.055 * Math.sin(angle * 3 + seed) + 0.03 * Math.sin(angle * 5 + seed * 1.4);
    points.push([cx + Math.cos(angle) * radius * wobble, cy + Math.sin(angle) * radius * wobble * 0.96]);
  }
  ctx.beginPath();
  for (let index = 0; index < steps; index += 1) {
    const current = points[index];
    const next = points[(index + 1) % steps];
    const midX = (current[0] + next[0]) / 2;
    const midY = (current[1] + next[1]) / 2;
    if (index === 0) ctx.moveTo(midX, midY);
    ctx.quadraticCurveTo(next[0], next[1], (next[0] + points[(index + 2) % steps][0]) / 2, (next[1] + points[(index + 2) % steps][1]) / 2);
  }
  ctx.closePath();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius: number) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function star(ctx: CanvasRenderingContext2D, x: number, y: number, radius = 3.4) {
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  ctx.lineTo(x + radius * 0.28, y - radius * 0.28);
  ctx.lineTo(x + radius, y);
  ctx.lineTo(x + radius * 0.28, y + radius * 0.28);
  ctx.lineTo(x, y + radius);
  ctx.lineTo(x - radius * 0.28, y + radius * 0.28);
  ctx.lineTo(x - radius, y);
  ctx.lineTo(x - radius * 0.28, y - radius * 0.28);
  ctx.closePath();
}
