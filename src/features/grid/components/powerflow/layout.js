// Grid Power Flow Diagram layout constants
export const NODE_POSITIONS = {
  grid: { x: -500, y: 150 },
  eldc: { x: 0, y: 150 },
  load: { x: 500, y: 150 },
};

export const NODE_TYPES_MAP = {
  grid: "source",
  eldc: "eldc",
  load: "load",
};

export const EDGE_DEFS = [
  { 
    id: "grid-eldc", 
    source: "grid", 
    target: "eldc", 
    sourceHandle: "source-right", 
    targetHandle: "target-grid", 
    colorKey: "grid", 
    sourceKey: "grid" 
  },
  { 
    id: "eldc-load", 
    source: "eldc", 
    target: "load", 
    sourceHandle: "source-top", 
    targetHandle: "target-left", 
    colorKey: "loadTop", 
    sourceKey: null 
  },
];

export const FLOW_COLORS = {
  grid: { line: "#BFDBFE", particle: "#2563EB" },
  loadTop: { line: "#BFDBFE", particle: "#EF4444" },
  offline: { line: "#E5E7EB", particle: "#9CA3AF" },
  warning: { line: "#FED7AA", particle: "#F97316" },
};

export const SPEED = {
  minDurationMs: 3500,
  maxDurationMs: 8500,
  referenceKw: 20,
};
