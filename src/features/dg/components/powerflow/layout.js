// DG Power Flow Diagram layout constants
export const NODE_POSITIONS = {
  generator: { x: -500, y: 150 },
  eldc: { x: 0, y: 150 },
  load: { x: 500, y: 150 },
};

export const NODE_TYPES_MAP = {
  generator: "source",
  eldc: "eldc",
  load: "load",
};

export const EDGE_DEFS = [
  { 
    id: "generator-eldc", 
    source: "generator", 
    target: "eldc", 
    sourceHandle: "source-right", 
    targetHandle: "target-gen", 
    colorKey: "generator", 
    sourceKey: "generator" 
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
  generator: { line: "#FECACA", particle: "#EF4444" },
  loadTop: { line: "#BFDBFE", particle: "#EF4444" },
  offline: { line: "#E5E7EB", particle: "#9CA3AF" },
  warning: { line: "#FED7AA", particle: "#F97316" },
};

export const SPEED = {
  minDurationMs: 3500,
  maxDurationMs: 8500,
  referenceKw: 20,
};
