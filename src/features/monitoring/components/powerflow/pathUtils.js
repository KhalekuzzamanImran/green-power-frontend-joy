// Pure helpers for working with the connection paths defined in layout.js.

import { SPEED } from "./layout";

// Map a telemetry kW value to a particle-traversal duration (ms), clamped so
// bursts of high power never flicker faster than the eye can follow.
export function speedFor(valueKw) {
  if (!valueKw || valueKw <= 0) return SPEED.maxDurationMs;
  const ratio = Math.min(valueKw / SPEED.referenceKw, 1);
  const span = SPEED.maxDurationMs - SPEED.minDurationMs;
  return SPEED.maxDurationMs - span * ratio;
}

// Linear interpolation between two SVG points, used to offset the animated pill
// so its visual center tracks the path instead of its top-left corner.
export function offsetPoint(point, offsetX, offsetY) {
  return { x: point.x + offsetX, y: point.y + offsetY };
}
