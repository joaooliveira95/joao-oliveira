import type { FrameInput } from "@/components/game/types";

const MOVE_KEYS = new Set(["arrowleft", "arrowright", "a", "d"]);

export type InputBinding = {
  getInput: () => FrameInput;
  destroy: () => void;
};

export function bindInput(
  target: HTMLElement,
  handlers: {
    isPlaying: () => boolean;
    onTogglePause: () => void;
  },
): InputBinding {
  const held = new Set<string>();
  let pointerX: number | null = null;
  let pointerSteer = false;
  let steer: "keys" | "pointer" = "keys";
  let touchId: number | null = null;

  const localX = (event: PointerEvent) => {
    const canvas = target.querySelector("canvas");
    const rect = (canvas ?? target).getBoundingClientRect();
    return event.clientX - rect.left;
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === "escape" || key === "p") {
      handlers.onTogglePause();
      event.preventDefault();
      return;
    }
    if (!handlers.isPlaying() || !MOVE_KEYS.has(key)) return;
    held.add(key);
    steer = "keys";
    pointerSteer = false;
    event.preventDefault();
  };

  const onKeyUp = (event: KeyboardEvent) => {
    held.delete(event.key.toLowerCase());
  };

  const onPointerDown = (event: PointerEvent) => {
    if (!handlers.isPlaying()) return;
    if (event.pointerType === "touch") {
      touchId = event.pointerId;
      try {
        target.setPointerCapture(event.pointerId);
      } catch {
        /* Capture can fail if the pointer already ended. */
      }
      event.preventDefault();
    }
    pointerX = localX(event);
    pointerSteer = true;
    steer = "pointer";
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!handlers.isPlaying()) return;
    if (event.pointerType === "touch" && touchId !== event.pointerId) return;
    pointerX = localX(event);
    pointerSteer = true;
    steer = "pointer";
  };

  const endTouch = (event: PointerEvent) => {
    if (event.pointerType !== "touch" || touchId !== event.pointerId) return;
    touchId = null;
    pointerSteer = false;
    steer = "keys";
  };

  const onLeave = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointerSteer = false;
    steer = "keys";
  };

  const onTouchMove = (event: TouchEvent) => {
    if (handlers.isPlaying()) event.preventDefault();
  };

  const onBlur = () => held.clear();

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);
  target.addEventListener("pointerdown", onPointerDown);
  target.addEventListener("pointermove", onPointerMove);
  target.addEventListener("pointerup", endTouch);
  target.addEventListener("pointercancel", endTouch);
  target.addEventListener("pointerleave", onLeave);
  target.addEventListener("touchmove", onTouchMove, { passive: false });

  return {
    getInput: () => {
      const left = held.has("arrowleft") || held.has("a");
      const right = held.has("arrowright") || held.has("d");
      let axis: -1 | 0 | 1 = 0;
      if (left && !right) axis = -1;
      if (right && !left) axis = 1;
      return {
        axis,
        pointerX,
        pointerSteer: axis === 0 && steer === "pointer" && pointerSteer,
      };
    },
    destroy: () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      target.removeEventListener("pointerdown", onPointerDown);
      target.removeEventListener("pointermove", onPointerMove);
      target.removeEventListener("pointerup", endTouch);
      target.removeEventListener("pointercancel", endTouch);
      target.removeEventListener("pointerleave", onLeave);
      target.removeEventListener("touchmove", onTouchMove);
      held.clear();
    },
  };
}
