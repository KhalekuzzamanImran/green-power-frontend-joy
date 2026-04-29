export const NODE_POSITIONS = {
  bess: { x: -50, y: 150 },
  eldc: { x: 350, y: 150 },
  load: { x: 750, y: 150 },
};

export const NODE_TYPES_MAP = {
  bess: "source",
  eldc: "eldc",
  load: "load",
};

export const EDGE_DEFS = [
  { 
    id: "bess-eldc", 
    source: "bess", 
    target: "eldc", 
    sourceHandle: "source-right", 
    targetHandle: "target-bess", 
    colorKey: "bess", 
    sourceKey: "bess" 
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
