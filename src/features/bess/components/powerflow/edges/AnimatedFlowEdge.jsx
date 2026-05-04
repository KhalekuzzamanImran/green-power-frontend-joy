import { useEffect, useMemo } from "react";
import { getSmoothStepPath } from "@xyflow/react";
import { motion, useMotionValue, animate } from "motion/react";
import { FLOW_COLORS, SPEED } from "../layout";

const BORDER_RADIUS = 30;

function speedFor(valueKw) {
  if (!valueKw || valueKw <= 0) return SPEED.maxDurationMs;
  const ratio = Math.min(valueKw / SPEED.referenceKw, 1);
  const span = SPEED.maxDurationMs - SPEED.minDurationMs;
  return SPEED.maxDurationMs - span * ratio;
}

export function AnimatedFlowEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  style = {},
}) {
  const { colorKey, status, kw, direction } = data || {};
  const isOffline = status === "offline";
  const isWarning = status === "warning";
  const active = status === "online" && (kw ?? 0) > 0;
  const colors = resolveColors(colorKey, status);
  const durationMs = speedFor(kw);

  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: BORDER_RADIUS,
  });

  return (
    <g>
      {/* The thick colored rail */}
      <path
        id={id}
        d={edgePath}
        stroke={colors.line}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={isOffline ? 0.55 : 0.95}
        style={style}
      />
      {/* Animated particle */}
      {active && (
        <FlowPill
          pathD={edgePath}
          color={colors.particle}
          durationMs={durationMs}
          direction={direction}
          isWarning={isWarning}
        />
      )}
    </g>
  );
}

function FlowPill({ pathD, color, durationMs, direction, isWarning }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);

  const pathEl = useMemo(() => {
    if (typeof document === "undefined") return null;
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", pathD);
    return el;
  }, [pathD]);

  useEffect(() => {
    if (!pathEl) return;

    let pathLength;
    try {
      pathLength = pathEl.getTotalLength();
    } catch {
      return;
    }
    if (!pathLength) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const forward = direction !== "reverse";

    const setPose = (t) => {
      const len = t * pathLength;
      const p0 = pathEl.getPointAtLength(len);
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
      duration: durationMs / 1000,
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
  }, [pathEl, durationMs, direction, x, y, rotate]);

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
          fill={color}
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
        fill={color}
      />
    </motion.g>
  );
}

function resolveColors(colorKey, status) {
  if (status === "offline") return FLOW_COLORS.offline;
  if (status === "warning") return FLOW_COLORS.warning;
  return FLOW_COLORS[colorKey] ?? FLOW_COLORS.offline;
}
