import type { ItemKind } from "@/components/game/types";

let context: AudioContext | null = null;
let muted = false;

export function setMuted(next: boolean) {
  muted = next;
}

export function unlockAudio() {
  const Context = window.AudioContext;
  if (!Context) return;
  if (!context) context = new Context();
  if (context.state === "suspended") void context.resume();
}

export function playCatch(kind: ItemKind) {
  if (!context || muted || context.state !== "running") return;
  const now = context.currentTime;
  if (kind === "cookie") {
    blip(520, now, 0.09, "sine", 0.035);
    blip(690, now + 0.045, 0.1, "sine", 0.025);
  } else if (kind === "bone") {
    blip(620, now, 0.09, "triangle", 0.04);
    blip(830, now + 0.07, 0.11, "sine", 0.03);
    blip(1040, now + 0.14, 0.14, "sine", 0.022);
  } else if (kind === "broccoli") {
    blip(150, now, 0.16, "triangle", 0.045);
    blip(96, now + 0.03, 0.18, "sine", 0.03);
  } else {
    blip(740, now, 0.08, "sine", 0.032);
    blip(980, now + 0.06, 0.12, "triangle", 0.028);
    blip(1240, now + 0.12, 0.14, "sine", 0.02);
  }
}

function blip(freq: number, when: number, duration: number, type: OscillatorType, volume: number) {
  if (!context) return;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  gain.gain.setValueAtTime(volume, when);
  gain.gain.exponentialRampToValueAtTime(0.0008, when + duration);
  osc.connect(gain);
  gain.connect(context.destination);
  osc.start(when);
  osc.stop(when + duration + 0.02);
}
