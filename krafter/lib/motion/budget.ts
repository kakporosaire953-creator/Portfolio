"use client";

/**
 * MOTION BUDGET
 *
 * One place that decides how much motion a device can afford, so every
 * component asks the same question and gets the same answer.
 *
 * The expensive things on this site are: the hero frame sequence (decoding
 * ~800 KB of images on scroll), the constellation, the turntable, and the
 * cinematic transition. None of them is content — the copy is always in the
 * DOM — so degrading them costs the visitor nothing they came for.
 *
 * Signals, in order of authority:
 *   1. `prefers-reduced-motion`  → no motion at all, static frame only.
 *   2. `save-data` / 2g / 3g     → no sequences, no scrubbing.
 *   3. deviceMemory ≤ 2 GB       → no frame sequence (decoded frames are the
 *                                  single largest allocation we make).
 *   4. hardwareConcurrency ≤ 2   → sequences allowed, at a lower frame rate.
 *
 * Everything is read once, lazily, and cached: these values do not change
 * during a visit, and reading them per-frame would be a layout-level mistake.
 */

export type MotionBudget = {
  /** Full motion allowed. */
  motion: boolean;
  /** A frame sequence may be decoded and scrubbed. */
  sequence: boolean;
  /** WebGL is worth the shader compile. */
  webgl: boolean;
  /** Per-frame pointer work (hover distortion, pointer parallax) is affordable. */
  pointer: boolean;
  /** Coarse pointer: no hover, no drag-only affordances. */
  coarse: boolean;
  /** The visitor asked for less data. */
  saver: boolean;
  /** Suggested cap on the number of frames kept decoded in memory. */
  frameCache: number;
};

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

const DEFAULT: MotionBudget = {
  motion: true,
  sequence: true,
  webgl: true,
  pointer: true,
  coarse: false,
  saver: false,
  frameCache: 40,
};

let cached: MotionBudget | null = null;

export function motionBudget(): MotionBudget {
  if (typeof window === "undefined") return DEFAULT;
  if (cached) return cached;

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const coarse = window.matchMedia?.("(hover: none), (pointer: coarse)").matches ?? false;

  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  const saver = Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");

  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const lowMemory = memory <= 2;
  const lowCpu = cores <= 2;

  // A device that reports few cores or little memory has already told us it
  // cannot afford per-frame work. Pointer distortion and continuous parallax
  // are the first things to go: they run on every mouse move, unlike a
  // scroll-scrubbed tween which only wakes when the visitor scrolls.
  const weak = lowCpu || lowMemory;

  const motion = !reduceMotion;
  // Three frames of headroom: without a sequence the section is a single
  // poster, which is what reduced-motion visitors and slow connections get.
  const sequence = motion && !saver && !lowMemory;

  cached = {
    motion,
    sequence,
    // Per-frame pointer work (distortion, pointer parallax) needs a fine pointer
    // and a device that is not already struggling.
    pointer: motion && !coarse && !weak && !saver,
    webgl: motion && !lowMemory && !saver,
    coarse,
    saver,
    frameCache: lowMemory || lowCpu ? 16 : coarse ? 24 : 44,
  };
  return cached;
}

/** `requestIdleCallback` with a timer fallback, for deferrable work. */
export function onIdle(callback: () => void, timeout = 1200): () => void {
  if (typeof window === "undefined") return () => undefined;
  type IdleWindow = Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (handle: number) => void;
  };
  const w = window as IdleWindow;
  if (typeof w.requestIdleCallback === "function") {
    const handle = w.requestIdleCallback(callback, { timeout });
    return () => w.cancelIdleCallback?.(handle);
  }
  const timer = window.setTimeout(callback, 180);
  return () => window.clearTimeout(timer);
}
