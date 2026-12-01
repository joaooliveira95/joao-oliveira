"use client";

import { useEffect, useRef } from "react";
import { playCatch, setMuted } from "@/components/game/audio";
import { createWorld, resizeWorld, updateWorld, type World } from "@/components/game/engine";
import { formatTime } from "@/components/game/format";
import { bindInput, type InputBinding } from "@/components/game/input";
import { createTreats, drawWorld, loadLena, type SceneAssets } from "@/components/game/render";
import { readSound } from "@/components/game/storage";
import type { RoundSummary } from "@/components/game/types";

type StageProps = {
  active: boolean;
  best: number;
  reduceMotion: boolean;
  onFinish: (summary: RoundSummary) => void;
  onTogglePause: () => void;
  scoreRef: React.RefObject<HTMLSpanElement | null>;
  timeRef: React.RefObject<HTMLParagraphElement | null>;
  fillRef: React.RefObject<HTMLSpanElement | null>;
  multRef: React.RefObject<HTMLSpanElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  liveRef: React.RefObject<HTMLParagraphElement | null>;
};

export function Stage({
  active,
  best,
  reduceMotion,
  onFinish,
  onTogglePause,
  scoreRef,
  timeRef,
  fillRef,
  multRef,
  trackRef,
  liveRef,
}: StageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phraseRef = useRef<HTMLParagraphElement>(null);
  const worldRef = useRef<World | null>(null);
  const assetsRef = useRef<SceneAssets | null>(null);
  const inputRef = useRef<InputBinding | null>(null);
  const activeRef = useRef(active);
  const reduceRef = useRef(reduceMotion);
  const onFinishRef = useRef(onFinish);
  const onTogglePauseRef = useRef(onTogglePause);
  const bestRef = useRef(best);

  useEffect(() => {
    activeRef.current = active;
    reduceRef.current = reduceMotion;
    onFinishRef.current = onFinish;
    onTogglePauseRef.current = onTogglePause;
    bestRef.current = best;
  }, [active, best, onFinish, onTogglePause, reduceMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const binding = bindInput(stage, {
      isPlaying: () => activeRef.current,
      onTogglePause: () => onTogglePauseRef.current(),
    });
    inputRef.current = binding;
    return () => binding.destroy();
  }, []);

  useEffect(() => {
    if (active) stageRef.current?.focus();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    if (!assetsRef.current) {
      const lena = loadLena();
      assetsRef.current = { lena: null, treats: createTreats() };
      lena.onload = () => {
        if (assetsRef.current) assetsRef.current.lena = lena;
      };
      if (lena.complete && lena.naturalWidth > 0) assetsRef.current.lena = lena;
    }

    const font = getComputedStyle(document.body).fontFamily || "sans-serif";
    let raf = 0;
    let last = performance.now();
    let nextAnnounce = 6;
    let announcedPhrase = "";
    let finished = false;

    const frame = (now: number) => {
      const ctx = canvas.getContext("2d");
      const assets = assetsRef.current;
      const rect = canvas.getBoundingClientRect();
      if (!ctx || !assets || rect.width < 8 || rect.height < 8) {
        raf = requestAnimationFrame(frame);
        return;
      }

      if (!worldRef.current) {
        worldRef.current = createWorld({
          width: rect.width,
          height: rect.height,
          best: bestRef.current,
          reduceMotion: reduceRef.current,
        });
      }

      const world = worldRef.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      world.reduceMotion = reduceRef.current;

      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const bufferW = Math.round(rect.width * dpr);
      const bufferH = Math.round(rect.height * dpr);
      if (canvas.width !== bufferW || canvas.height !== bufferH) {
        canvas.width = bufferW;
        canvas.height = bufferH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      resizeWorld(world, rect.width, rect.height);

      if (world.status === "playing") {
        const caught = updateWorld(
          world,
          dt,
          inputRef.current?.getInput() ?? { axis: 0, pointerX: null, pointerSteer: false },
        );
        setMuted(!readSound());
        for (const kind of caught) playCatch(kind);
      }

      drawWorld(ctx, world, assets, font);
      paintHud(world);

      if (world.status === "finished" && !finished) {
        finished = true;
        onFinishRef.current({
          score: world.score,
          cookies: world.cookies,
          best: world.best,
          isNewBest: world.isNewBest,
        });
      }

      raf = requestAnimationFrame(frame);
    };

    const paintHud = (world: World) => {
      if (scoreRef.current) scoreRef.current.textContent = String(world.score);
      if (timeRef.current) timeRef.current.textContent = formatTime(world.timeLeft);
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${Math.max(0, world.timeLeft / world.config.duration)})`;
      }
      if (multRef.current) multRef.current.hidden = world.multiplierLeft <= 0;
      if (trackRef.current) {
        const seconds = world.timeLeft <= 0 ? 0 : Math.ceil(world.timeLeft);
        trackRef.current.setAttribute("aria-valuenow", String(seconds));
        trackRef.current.setAttribute("aria-valuetext", `${formatTime(world.timeLeft)} remaining`);
      }
      if (phraseRef.current) {
        const text = world.phraseLife > 0 ? world.phrase : "";
        if (phraseRef.current.textContent !== text) phraseRef.current.textContent = text;
        const visible = text ? (world.reduceMotion ? 1 : Math.min(1, world.phraseLife / 0.28)) : 0;
        phraseRef.current.style.opacity = String(visible);
      }
      if (liveRef.current && world.phrase && world.phraseLife > 0.9 && world.phrase !== announcedPhrase) {
        if (world.phrase !== "Nom nom!" && world.phrase !== "Good girl!") {
          announcedPhrase = world.phrase;
          liveRef.current.textContent = `${world.phrase} Score ${world.score}.`;
        }
      }
      if (liveRef.current && world.elapsed >= nextAnnounce && world.status === "playing") {
        nextAnnounce = world.elapsed + 6;
        liveRef.current.textContent = `Score ${world.score}. ${formatTime(world.timeLeft)} remaining.`;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, fillRef, liveRef, multRef, scoreRef, timeRef, trackRef]);

  return (
    <div
      ref={stageRef}
      className={"heist-stage"}
      tabIndex={0}
      role="application"
      aria-roledescription="game"
      aria-label="Playing field. Move Lena with the arrow keys or A and D."
      onContextMenu={(event) => event.preventDefault()}
    >
      <canvas ref={canvasRef} className={"heist-canvas"} />
      <p ref={phraseRef} className={"heist-phrase"} aria-hidden="true" />
    </div>
  );
}
