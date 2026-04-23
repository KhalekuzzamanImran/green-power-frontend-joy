import { useEffect, useMemo } from "react";
import { motion, useMotionValue, animate } from "motion/react";

// A single glowing pill that travels along `edge.d`. Measures the path via a
// detached SVGPathElement (no DOM refs needed). Reads two adjacent points on
// every frame so the pill rotates to follow the path tangent — crucial on the
// bent corners where a fixed-horizontal pill would look detached from the rail.
export function FlowParticle({ edge }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);

  const pathEl = useMemo(() => {
    if (typeof document === "undefined") return null;
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", edge.d);
    return el;
  }, [edge.d]);

  useEffect(() => {
    if (!pathEl) return;
    if (!edge.active) return;

    let pathLength;
    try {
      pathLength = pathEl.getTotalLength();
    } catch {
      return;
    }
    if (!pathLength) return;

    const reduced =
      typeof window !== "undefined"
      && window.matchMedia
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const forward = edge.direction !== "reverse";

    const setPose = (t) => {
      const len = t * pathLength;
      const p0 = pathEl.getPointAtLength(len);
      // Sample 1 unit ahead (along direction of travel) for the tangent.
      // At t≈1 this would clip, so we clamp the look-ahead.
      const ahead = Math.min(len + 1, pathLength);
      const behind = Math.max(len - 1, 0);
      const p1 = forward
        ? pathEl.getPointAtLength(ahead)
        : pathEl.getPointAtLength(behind);
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      x.set(p0.x);
      y.set(p0.y);
      rotate.set(angle);
    };

    setPose(reduced ? 0.5 : forward ? 0 : 1);

    if (reduced) return;

    const from = forward ? 0 : 1;
    const to = forward ? 1 : 0;

    const controls = animate(from, to, {
      duration: edge.durationMs / 1000,
      ease: "linear",
      repeat: Infinity,
      onUpdate: setPose,
    });

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") controls.pause();
      else controls.play();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      controls.stop();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [pathEl, edge.active, edge.direction, edge.durationMs, x, y, rotate]);

  if (!edge.active) return null;

  const isWarning = edge.status === "warning";
  const pillW = 24;
  const pillH = 10;

  return (
    <motion.g style={{ x, y, rotate }}>
      {isWarning && (
        <motion.rect
          width={pillW + 8}
          height={pillH + 8}
          x={-(pillW + 8) / 2}
          y={-(pillH + 8) / 2}
          rx={(pillH + 8) / 2}
          fill={edge.particleColor}
          opacity={0.25}
          animate={{ opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      )}
      <rect
        width={pillW}
        height={pillH}
        x={-pillW / 2}
        y={-pillH / 2}
        rx={pillH / 2}
        fill={edge.particleColor}
      />
    </motion.g>
  );
}
