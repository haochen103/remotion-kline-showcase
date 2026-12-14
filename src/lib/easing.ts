export const clamp = (value: number, min: number, max: number) => {
  return Math.min(max, Math.max(min, value));
};

export const lerp = (from: number, to: number, progress: number) => {
  return from + (to - from) * progress;
};

export const easeOutCubic = (t: number) => {
  const p = clamp(t, 0, 1);
  return 1 - Math.pow(1 - p, 3);
};

export const easeInOutCubic = (t: number) => {
  const p = clamp(t, 0, 1);
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
};

export const easeOutQuad = (t: number) => {
  const p = clamp(t, 0, 1);
  return 1 - (1 - p) * (1 - p);
};

export const easeOutQuint = (t: number) => {
  const p = clamp(t, 0, 1);
  return 1 - Math.pow(1 - p, 5);
};

/** Linear ramp between two frame numbers, clamped to 0..1. */
export const progress = (frame: number, start: number, end: number) => {
  return clamp((frame - start) / (end - start), 0, 1);
};