// Transform raw `powerFlow` telemetry from the mock/API into normalized
// { nodes, edges } the renderer consumes. Keeping this pure makes the visual
// layer trivial to reason about and easy to drive from real WebSocket data
// later.

import { NODES, EDGES, FLOW_COLORS } from "./layout";
import { speedFor } from "./pathUtils";

const SOURCE_KEYS = ["pv", "bess", "grid", "generator"];

export function buildFlowGraph(powerFlow) {
  const { sources = {}, loads = [], eldc = {} } = powerFlow || {};

  const nodes = [];

  for (const key of SOURCE_KEYS) {
    const source = sources[key] || { kw: 0, status: "offline", direction: "forward" };
    nodes.push({
      ...NODES[key],
      kw: source.kw ?? 0,
      status: source.status ?? "online",
      direction: source.direction ?? "forward",
    });
  }

  nodes.push({
    ...NODES.eldc,
    status: eldc.status ?? "online",
  });

  // Map provided loads to the two fixed load slots (top / bottom).
  const loadSlots = ["loadTop", "loadBottom"];
  loadSlots.forEach((slotKey, index) => {
    const load = loads[index] || { kw: 0, status: "offline" };
    nodes.push({
      ...NODES[slotKey],
      kw: load.kw ?? 0,
      status: load.status ?? "online",
    });
  });

  // Build edges with derived visual state. Each edge inherits status/direction
  // from its source (for source→ELDC edges) or from ELDC (for ELDC→load edges).
  const edges = EDGES.map((edge) => {
    const sourceStatus = edge.sourceKey ? sources[edge.sourceKey]?.status : eldc.status;
    const sourceKw = edge.sourceKey ? (sources[edge.sourceKey]?.kw ?? 0) : estimateEldcOutput(loads, edge.toNode);
    const direction = edge.sourceKey ? (sources[edge.sourceKey]?.direction ?? "forward") : "forward";

    const status = sourceStatus ?? "online";
    const colors = resolveColors(edge.colorKey, status);
    const active = status === "online" && sourceKw > 0;

    return {
      ...edge,
      status,
      direction,
      kw: sourceKw,
      active,
      lineColor: colors.line,
      particleColor: colors.particle,
      durationMs: speedFor(sourceKw),
    };
  });

  return { nodes, edges };
}

function resolveColors(colorKey, status) {
  if (status === "offline") return FLOW_COLORS.offline;
  if (status === "warning") return FLOW_COLORS.warning;
  return FLOW_COLORS[colorKey] ?? FLOW_COLORS.offline;
}

// ELDC→load edges aren't tied to a single source; approximate the particle
// speed from the load's demand so downstream flow reads as meaningful motion.
function estimateEldcOutput(loads, toNode) {
  const load = toNode === "loadTop" ? loads[0] : loads[1];
  return load?.kw ?? 0;
}
