// Transform raw `powerFlow` telemetry from the mock/API into React Flow
// { nodes, edges } arrays. Keeping this pure makes the visual layer trivial
// to reason about and easy to drive from real WebSocket data later.

import {
  NODE_POSITIONS,
  NODE_TYPES_MAP,
  NODE_LABELS,
  EDGE_DEFS,
} from "./layout";

const SOURCE_KEYS = ["pv", "bess", "grid", "generator"];

export function buildFlowGraph(powerFlow) {
  const { sources = {}, loads = [], eldc = {} } = powerFlow || {};

  const nodes = [];

  // ── Source nodes ─────────────────────────────────────────────────────────
  for (const key of SOURCE_KEYS) {
    const source = sources[key] || { kw: 0, status: "offline", direction: "forward" };
    nodes.push({
      id: key,
      type: NODE_TYPES_MAP[key], // "source"
      position: NODE_POSITIONS[key],
      data: {
        nodeKey: key,
        label: NODE_LABELS[key],
        kw: source.kw ?? 0,
        status: source.status ?? "online",
        direction: source.direction ?? "forward",
      },
    });
  }

  // ── ELDC node ───────────────────────────────────────────────────────────
  nodes.push({
    id: "eldc",
    type: "eldc",
    position: NODE_POSITIONS.eldc,
    data: {
      status: eldc.status ?? "online",
    },
  });

  // ── Load nodes ──────────────────────────────────────────────────────────
  const loadSlots = ["loadTop", "loadBottom"];
  loadSlots.forEach((slotKey, index) => {
    const load = loads[index] || { kw: 0, status: "offline" };
    nodes.push({
      id: slotKey,
      type: "load",
      position: NODE_POSITIONS[slotKey],
      data: {
        kw: load.kw ?? 0,
        status: load.status ?? "online",
      },
    });
  });

  // ── Edges ───────────────────────────────────────────────────────────────
  const edges = EDGE_DEFS.map((def) => {
    const sourceStatus = def.sourceKey
      ? sources[def.sourceKey]?.status
      : eldc.status;
    const sourceKw = def.sourceKey
      ? (sources[def.sourceKey]?.kw ?? 0)
      : estimateEldcOutput(loads, def.target);
    const direction = def.sourceKey
      ? (sources[def.sourceKey]?.direction ?? "forward")
      : "forward";

    const status = sourceStatus ?? "online";

    return {
      id: def.id,
      source: def.source,
      target: def.target,
      sourceHandle: def.sourceHandle,
      targetHandle: def.targetHandle,
      type: "animatedFlow",
      data: {
        colorKey: def.colorKey,
        status,
        kw: sourceKw,
        direction,
      },
    };
  });

  return { nodes, edges };
}

// ELDC→load edges aren't tied to a single source; approximate the particle
// speed from the load's demand so downstream flow reads as meaningful motion.
function estimateEldcOutput(loads, toNode) {
  const load = toNode === "loadTop" ? loads[0] : loads[1];
  return load?.kw ?? 0;
}
