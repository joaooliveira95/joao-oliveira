"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { unlockAudio } from "@/components/game/audio";
import { gameConfig, resultFor, sprites } from "@/components/game/config";
import { cookieCountLabel, formatTime } from "@/components/game/format";
import { Stage } from "@/components/game/stage";
import { readBest, readSound, subscribeStorage, writeBest, writeSound } from "@/components/game/storage";
import type { RoundSummary } from "@/components/game/types";
import { Highlight } from "@/components/ui/highlight";

type Mode = "intro" | "playing" | "paused" | "finished";

function subscribeMotion(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function motionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Heist() {
  const [mode, setMode] = useState<Mode>("intro");
  const [round, setRound] = useState(0);
  const [summary, setSummary] = useState<RoundSummary | null>(null);
  const best = useSyncExternalStore(subscribeStorage, readBest, () => 0);
  const soundOn = useSyncExternalStore(subscribeStorage, readSound, () => true);
  const reduceMotion = useSyncExternalStore(subscribeMotion, motionPreference, () => false);
  const resumeRef = useRef<HTMLButtonElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const timeRef = useRef<HTMLParagraphElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const multRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const lena = new window.Image();
    lena.src = sprites.player.src;
  }, []);

  useEffect(() => {
    if (mode !== "playing") return;
    const onHide = () => {
      if (document.hidden) setMode("paused");
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, [mode]);

  useEffect(() => {
    if (mode === "paused") resumeRef.current?.focus();
    if (mode === "finished") resultRef.current?.focus();
  }, [mode]);

  function begin() {
    setSummary(null);
    unlockAudio();
    setRound((value) => value + 1);
    setMode("playing");
  }

  function togglePause() {
    setMode((current) => {
      if (current === "playing") return "paused";
      if (current === "paused") return "playing";
      return current;
    });
  }

  function toggleSound() {
    const next = !readSound();
    writeSound(next);
    if (next) unlockAudio();
  }

  function finish(result: RoundSummary) {
    if (liveRef.current) liveRef.current.textContent = "";
    if (result.isNewBest) writeBest(result.score);
    setSummary(result);
    setMode("finished");
  }

  const playing = mode === "playing" || mode === "paused";
  const outcome = summary ? resultFor(summary.score) : null;
  const portrait = outcome?.mood === "sleepy" ? sprites.results.sleepy : sprites.results.happy;

  return (
    <>
      <a className="skip-link" href="#heist">
        Skip to game
      </a>
      <main id="heist" className={"heist-page"} data-state={mode}>
        <div className={"heist-shell"}>
          <Link href="/" className={"heist-back"}>
            <span aria-hidden="true">←</span>
            Back to portfolio
          </Link>

          {mode === "intro" ? (
            <section className={"heist-intro"} aria-labelledby="heist-title">
              <h1 id="heist-title" className={"heist-title"}>
                Lena’s Cookie Heist
              </h1>
              <p className={"heist-tagline"}>
                She’s a good girl. <Highlight>Mostly.</Highlight>
              </p>
              <div className={"heist-portrait"}>
                <Image
                  src={sprites.intro.src}
                  alt={sprites.intro.alt}
                  width={sprites.intro.width}
                  height={sprites.intro.height}
                  sizes="(min-width: 48rem) 220px, 52vw"
                  className={"heist-portraitImg"}
                  priority
                />
              </div>
              <p className={"heist-lede"}>
                Lena found your secret cookie stash. Help her catch as many treats as possible before
                time runs out.
              </p>
              <button type="button" className="btn btn-primary heist-playButton" onClick={begin}>
                Let’s play
              </button>
              <div className={"heist-meta"}>
                <p className={"heist-best"}>Personal best · {best > 0 ? best : "—"}</p>
                <p className={"heist-hintFine"}>Arrow keys or A and D. The mouse works too.</p>
                <p className={"heist-hintCoarse"}>Drag sideways to move Lena.</p>
                <p className={"heist-hintHybrid"}>Arrows, A and D, or drag.</p>
                <p className="sr-only">
                  Each round lasts {gameConfig.duration} seconds. Cookies are worth 10 points, a golden
                  bone 50, and broccoli takes 20 away. A golden cookie doubles points for{" "}
                  {gameConfig.doubleDuration} seconds. Pause with Escape or P.
                </p>
              </div>
            </section>
          ) : null}

          {playing ? (
            <section className={"heist-play"}>
              <h1 className="sr-only">Lena’s Cookie Heist</h1>
              <div className={"heist-hud"}>
                <p className={"heist-score"}>
                  <span className={"heist-label"}>Score</span>
                  <span ref={scoreRef}>0</span>
                  <span ref={multRef} className={"heist-mult"} hidden>
                    ×2
                  </span>
                </p>
                <p className={"heist-time"} ref={timeRef}>
                  {formatTime(gameConfig.duration)}
                </p>
                <p className={"heist-bestHud"}>
                  <span className={"heist-label"}>Best</span>
                  {best > 0 ? best : "—"}
                </p>
              </div>
              <div
                ref={trackRef}
                className={"heist-track"}
                role="progressbar"
                aria-label="Time remaining"
                aria-valuemin={0}
                aria-valuemax={gameConfig.duration}
                aria-valuenow={gameConfig.duration}
                aria-valuetext={`${formatTime(gameConfig.duration)} remaining`}
              >
                <span ref={fillRef} className={"heist-fill"} />
              </div>
              <div className={"heist-hudActions"}>
                <button
                  type="button"
                  className={"heist-textButton"}
                  onClick={togglePause}
                  hidden={mode === "paused"}
                >
                  Pause
                </button>
                <button
                  type="button"
                  className={"heist-soundButton"}
                  aria-pressed={soundOn}
                  onClick={toggleSound}
                >
                  {soundOn ? "Sound on" : "Sound off"}
                </button>
              </div>
              <div className={"heist-stageSlot"}>
                <Stage
                  key={round}
                  active={mode === "playing"}
                  best={best}
                  reduceMotion={reduceMotion}
                  onFinish={finish}
                  onTogglePause={togglePause}
                  scoreRef={scoreRef}
                  timeRef={timeRef}
                  fillRef={fillRef}
                  multRef={multRef}
                  trackRef={trackRef}
                  liveRef={liveRef}
                />
                {mode === "paused" ? (
                  <div className={"heist-veil"} role="status">
                    <p className={"heist-paused"}>Paused</p>
                    <button ref={resumeRef} type="button" className="btn btn-primary" onClick={togglePause}>
                      Resume
                    </button>
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}

          {mode === "finished" && summary && outcome ? (
            <section className={"heist-results"}>
              <div className={"heist-resultCopy"} id="heist-summary">
                <h1 ref={resultRef} tabIndex={-1} className={"heist-resultTitle"}>
                  Heist complete.
                </h1>
                <p className={"heist-finalScore"}>{summary.score}</p>
                <p className={"heist-stat"}>{cookieCountLabel(summary.cookies)}</p>
                <p className={"heist-stat"}>
                  Personal best · {summary.best > 0 ? summary.best : "—"}
                </p>
                {summary.isNewBest ? <p className={"heist-record"}>New record</p> : null}
                <p className={"heist-message"}>{outcome.message}</p>
                <div className={"heist-actions"}>
                  <button type="button" className="btn btn-primary" onClick={begin}>
                    Play again
                  </button>
                  <Link className="btn btn-secondary" href="/">
                    Back to portfolio
                  </Link>
                </div>
              </div>
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                sizes="(min-width: 48rem) 240px, 58vw"
                className={"heist-resultArt"}
              />
            </section>
          ) : null}
        </div>
        <p ref={liveRef} className="sr-only" aria-live="polite" />
      </main>
    </>
  );
}
