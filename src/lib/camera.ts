import { easeInOutCubic, easeOutCubic, lerp } from './easing';

export type Camera = {
  /** horizontal scale of the chart world */
  scaleX: number;
  /** vertical scale of the chart world */
  scaleY: number;
  /** horizontal translation in screen pixels */
  translateX: number;
  /** vertical translation in screen pixels */
  translateY: number;
};

const IDENTITY: Camera = { scaleX: 1, scaleY: 1, translateX: 0, translateY: 0 };

/**
 * Stage 1 — a gentle push that keeps the latest candle anchored while the
 * header slides towards the left edge (measured from the reference frames).
 */
const PUSH: Camera = {
  scaleX: 1.13,
  scaleY: 1.014,
  translateX: -231.5,
  translateY: -1.9,
};

/** Stage 2 — the big dive onto the highlighted candle at the right edge. */
const DIVE: Camera = {
  scaleX: 2.26,
  scaleY: 2.03,
  translateX: -2362,
  translateY: -627,
};

export const TIMING = {
  pushStart: 0,
  pushEnd: 0.6,
  diveStart: 2.45,
  diveEnd: 3.2,
  highlightStart: 2.6,
  highlightEnd: 3.3,
  glowStart: 5.22,
  glowWipeEnd: 5.45,
  glowFlashes: [
    [5.45, 5.62],
    [5.98, 6.2],
    [6.5, 6.72],
  ] as [number, number][],
  glowEnd: 6.85,
};

const blend = (from: Camera, to: Camera, p: number): Camera => ({
  scaleX: lerp(from.scaleX, to.scaleX, p),
  scaleY: lerp(from.scaleY, to.scaleY, p),
  translateX: lerp(from.translateX, to.translateX, p),
  translateY: lerp(from.translateY, to.translateY, p),
});

export const getCamera = (timeInSeconds: number): Camera => {
  if (timeInSeconds <= TIMING.pushEnd) {
    const p = easeOutCubic(timeInSeconds / TIMING.pushEnd);
    return blend(IDENTITY, PUSH, p);
  }
  if (timeInSeconds <= TIMING.diveStart) {
    return PUSH;
  }
  if (timeInSeconds <= TIMING.diveEnd) {
    const p = easeInOutCubic(
      (timeInSeconds - TIMING.diveStart) / (TIMING.diveEnd - TIMING.diveStart),
    );
    return blend(PUSH, DIVE, p);
  }
  return DIVE;
};

export const cameraToTransform = (camera: Camera) => {
  return `translate(${camera.translateX}px, ${camera.translateY}px) scale(${camera.scaleX}, ${camera.scaleY})`;
};