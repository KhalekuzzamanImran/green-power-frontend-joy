// Power Flow Diagram layout constants — React Flow edition.
//
// Node positions are in React Flow coordinate space. React Flow measures
// positions from the top-left corner of each node. The diagram is designed
// for a ~960×460 card (matching the Figma frame) and will be auto-fitted
// via `fitView`.
//
// Coordinate conventions:
// - Sources live in a single vertical column on the left.
// - Loads live in a single vertical column on the right.
// - ELDC is centered horizontally between the two columns.

// ── Column X anchors ──────────────────────────────────────────────────────
const SOURCE_X = -700;
const ELDC_X = 200;
const LOAD_X = 1000;

// ── Source Y positions (top-left of each node) ────────────────────────────
const PV_Y = -50;
const BS_Y = 100;
const GR_Y = 230;
const GN_Y = 360;

// ── Load Y positions ─────────────────────────────────────────────────────
const LT_Y = -55;
const LB_Y = 260;

// ── ELDC Y ───────────────────────────────────────────────────────────────
const ELDC_Y = 0;

// Node position map — keyed by node ID, used by telemetryUtils to build
// React Flow node objects.
export const NODE_POSITIONS = {
  pv: { x: SOURCE_X, y: PV_Y },
  bess: { x: SOURCE_X, y: BS_Y },
  grid: { x: SOURCE_X, y: GR_Y },
  generator: { x: SOURCE_X, y: GN_Y },
  eldc: { x: ELDC_X, y: ELDC_Y },
  loadTop: { x: LOAD_X, y: LT_Y },
  loadBottom: { x: LOAD_X, y: LB_Y },
};

// Node type mapping for React Flow.
export const NODE_TYPES_MAP = {
  pv: "source",
  bess: "source",
  grid: "source",
  generator: "source",
  eldc: "eldc",
  loadTop: "load",
  loadBottom: "load",
};

// Static labels for each source node.
export const NODE_LABELS = {
  pv: "PV",
  bess: "BESS",
  grid: "Grid",
  generator: "Generator",
};

// Edge definitions — describes the wiring between nodes.
// `sourceHandle` / `targetHandle` must match the Handle `id` props in the
// custom node components.
export const EDGE_DEFS = [
  { id: "pv-eldc", source: "pv", target: "eldc", sourceHandle: "source-right", targetHandle: "target-pv", colorKey: "pv", sourceKey: "pv" },
  { id: "bess-eldc", source: "bess", target: "eldc", sourceHandle: "source-right", targetHandle: "target-bess", colorKey: "bess", sourceKey: "bess" },
  { id: "grid-eldc", source: "grid", target: "eldc", sourceHandle: "source-right", targetHandle: "target-grid", colorKey: "grid", sourceKey: "grid" },
  { id: "generator-eldc", source: "generator", target: "eldc", sourceHandle: "source-right", targetHandle: "target-gen", colorKey: "generator", sourceKey: "generator" },
  { id: "eldc-loadTop", source: "eldc", target: "loadTop", sourceHandle: "source-top", targetHandle: "target-left", colorKey: "loadTop", sourceKey: null },
  { id: "eldc-loadBottom", source: "eldc", target: "loadBottom", sourceHandle: "source-bottom", targetHandle: "target-left", colorKey: "loadBottom", sourceKey: null },
];

export const FLOW_COLORS = {
  pv: { line: "#A7F3D0", particle: "#10B981" },
  bess: { line: "#FDE68A", particle: "#F59E0B" },
  grid: { line: "#BFDBFE", particle: "#2563EB" },
  generator: { line: "#FECACA", particle: "#EF4444" },
  loadTop: { line: "#BFDBFE", particle: "#EF4444" },
  loadBottom: { line: "#BFDBFE", particle: "#10B981" },
  offline: { line: "#E5E7EB", particle: "#9CA3AF" },
  warning: { line: "#FED7AA", particle: "#F97316" },
};

export const SPEED = {
  minDurationMs: 3500,
  maxDurationMs: 8500,
  referenceKw: 20,
};
