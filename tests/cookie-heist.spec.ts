import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { gameConfig, resultFor } from "../src/components/game/config";
import { createWorld, playerCatchBox, updateWorld, type World } from "../src/components/game/engine";
import { readBest, writeBest } from "../src/components/game/storage";
import type { FrameInput, ItemKind } from "../src/components/game/types";

const quiet = {
  ...gameConfig,
  grace: 100,
  maxItems: 0,
  spawnInterval: { start: 100, end: 100 },
};

function idle(): FrameInput {
  return { axis: 0, pointerX: null, pointerSteer: false };
}

function run(world: World, seconds: number, input: FrameInput = idle()) {
  let left = seconds;
  while (left > 0) {
    const dt = Math.min(0.05, left);
    updateWorld(world, dt, input);
    left -= dt;
  }
}

function drop(world: World, kind: ItemKind, x?: number) {
  const box = playerCatchBox(world);
  world.items.push({
    id: world.items.length + 1,
    kind,
    x: x ?? box.x + box.w / 2,
    y: box.y + box.h / 2,
    r: 8,
    speedMul: 1,
    spin: 0,
    angle: 0,
    vy: 0,
  });
}

function mulberry32(seed: number) {
  let value = seed >>> 0;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("catching scores, misses, and ends the round", () => {
  const world = createWorld({ width: 480, height: 340, best: 80, config: quiet });
  drop(world, "cookie");
  updateWorld(world, 0.016, idle());
  expect(world.score).toBe(10);
  expect(world.cookies).toBe(1);
  expect(world.items).toHaveLength(0);

  drop(world, "bone");
  updateWorld(world, 0.016, idle());
  expect(world.score).toBe(60);

  world.score = 15;
  drop(world, "broccoli");
  updateWorld(world, 0.016, idle());
  expect(world.score).toBe(0);
  drop(world, "broccoli");
  updateWorld(world, 0.016, idle());
  expect(world.score).toBe(0);

  drop(world, "cookie", 12);
  updateWorld(world, 0.016, idle());
  expect(world.score).toBe(0);

  drop(world, "golden");
  updateWorld(world, 0.016, idle());
  expect(world.multiplierLeft).toBeGreaterThan(4.9);
  drop(world, "cookie");
  updateWorld(world, 0.016, idle());
  expect(world.score).toBe(30);

  run(world, 5.2);
  const before = world.score;
  drop(world, "cookie");
  updateWorld(world, 0.016, idle());
  expect(world.score - before).toBe(10);

  const start = world.playerX;
  run(world, 0.2, { axis: 1, pointerX: null, pointerSteer: false });
  expect(world.playerX).toBeGreaterThan(start + 80);
  const stopped = world.playerX;
  run(world, 0.12);
  expect(world.playerX).toBeCloseTo(stopped, 0);

  world.playerX = world.width / 2;
  run(world, 0.3, { axis: 0, pointerX: 30, pointerSteer: true });
  expect(world.playerX).toBeLessThan(70);

  const timed = createWorld({
    width: 400,
    height: 300,
    best: 0,
    config: { ...quiet, duration: 1 },
  });
  drop(timed, "cookie");
  updateWorld(timed, 0.016, idle());
  run(timed, 1.1);
  expect(timed.status).toBe("finished");
  expect(timed.timeLeft).toBe(0);
  expect(timed.isNewBest).toBe(true);
  expect(timed.best).toBe(10);

  expect(resultFor(0).message).toBe("Lena demands a second attempt.");
  expect(resultFor(0).mood).toBe("sleepy");
  expect(resultFor(300).message).toBe("A respectable amount of cookies.");
  expect(resultFor(500).message).toBe("An excellent day’s work.");
  expect(resultFor(800).message).toBe("Professional cookie thief.");
  expect(resultFor(1200).message).toBe("Lena regrets nothing.");
  expect(resultFor(1200).mood).toBe("happy");
});

test("treats spawn across the playing field", () => {
  const world = createWorld({
    width: 500,
    height: 360,
    rng: mulberry32(11),
    config: { ...gameConfig, grace: 0 },
  });
  const seen = new Set<number>();
  const xs: number[] = [];
  let elapsed = 0;
  while (elapsed < 16 && world.status === "playing") {
    world.playerX = world.playerSize.width / 2;
    updateWorld(world, 1 / 60, idle());
    for (const item of world.items) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      xs.push(item.x);
    }
    elapsed += 1 / 60;
  }

  expect(xs.length).toBeGreaterThan(12);
  expect(Math.min(...xs)).toBeLessThan(world.width * 0.3);
  expect(Math.max(...xs)).toBeGreaterThan(world.width * 0.7);
});

test("personal best is stored on this device", () => {
  const memory = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    },
  });
  expect(readBest()).toBe(0);
  writeBest(180);
  expect(readBest()).toBe(180);
});

test("the heist is playable and keeps the portfolio chrome off the page", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lena-cookie-heist-best", "240"));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/play");
  await expect(page.getByRole("heading", { name: /Lena.s Cookie Heist/ })).toBeVisible();
  await expect(page.getByText("Personal best · 240")).toBeVisible();
  await expect(page.getByText(/Arrow keys or A and D/)).toBeVisible();
  await expect(page.getByRole("link", { name: "JOÃO OLIVEIRA" })).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Primary" })).toHaveCount(0);

  const intro = await new AxeBuilder({ page }).analyze();
  expect(intro.violations).toEqual([]);

  await page.getByRole("button", { name: /Let.s play/ }).click();
  const stage = page.getByRole("application");
  await expect(stage).toBeVisible();
  const box = await stage.boundingBox();
  expect(box && box.width).toBeGreaterThan(200);
  expect(box && box.height).toBeGreaterThan(160);
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(80);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.down("a");
  await page.waitForTimeout(60);
  await page.keyboard.up("a");
  if (box) {
    await page.mouse.move(box.x + 40, box.y + box.height - 30);
    await page.mouse.move(box.x + box.width - 40, box.y + box.height - 30);
  }

  await page.keyboard.press("p");
  await expect(page.getByRole("status")).toContainText("Paused");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Pause" })).toBeVisible();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Resume" }).click();
  await expect(page.getByRole("button", { name: "Pause" })).toBeVisible();
  await page.getByRole("button", { name: "Sound on" }).click();
  await expect(page.getByRole("button", { name: "Sound off" })).toHaveAttribute("aria-pressed", "false");
});

test("the playing field fits the viewport", async ({ page }) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/play");
    const introOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(introOverflow, `intro ${viewport.width}`).toBe(false);
    await page.getByRole("button", { name: /Let.s play/ }).click();
    const playOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(playOverflow, `play ${viewport.width}`).toBe(false);
    const stage = await page.getByRole("application").boundingBox();
    expect(stage && stage.width).toBeLessThanOrEqual(viewport.width);
    expect(stage && stage.y + (stage?.height ?? 0)).toBeLessThanOrEqual(viewport.height + 1);
  }
});

test.describe("touch controls", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("dragging inside the field does not scroll the page", async ({ page }) => {
    await page.goto("/play");
    await expect(page.getByText("Drag sideways to move Lena.")).toBeVisible();
    await page.getByRole("button", { name: /Let.s play/ }).click();
    const stage = page.getByRole("application");
    const box = await stage.boundingBox();
    if (!box) throw new Error("The playing field did not render.");
    await page.touchscreen.tap(box.x + box.width * 0.2, box.y + box.height * 0.7);
    await page.touchscreen.tap(box.x + box.width * 0.8, box.y + box.height * 0.7);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);
  });
});

test("the footer links to the game without adding it to the main navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  const play = page.getByRole("link", { name: "Play with Lena" });
  await expect(play).toHaveAttribute("href", "/play");
  await play.click();
  await expect(page).toHaveURL("/play");
  await expect(page.getByRole("heading", { name: /Lena.s Cookie Heist/ })).toBeVisible();
  await page.getByRole("link", { name: "Back to portfolio" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: /Digital experiences/ })).toBeVisible();
});
