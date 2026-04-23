// Power Flow Diagram layout constants.
//
// The viewBox aspect (1400x500 ≈ 2.8:1) is tuned to the card-body aspect on the
// 1080p TV deployment target. PowerFlowSvg uses `preserveAspectRatio="xMidYMid meet"`
// so the diagram keeps its proportions and scales cleanly into wider cards.
//
// Coordinate conventions:
// - Sources live in a single vertical column at `SOURCE_X` so icons, labels,
//   and values line up perfectly.
// - Loads live in a single vertical column at `LOAD_X`.
// - ELDC is centered horizontally between the two columns.

export const VIEWBOX = { width: 1400, height: 500 };

// Column anchors — every source shares SOURCE_X, every load shares LOAD_X.
// Sources are pushed to the far left and loads to the far right so the diagram
// fills the card's width edge-to-edge under `preserveAspectRatio="xMidYMid meet"`.
const SOURCE_X = 20;
const SOURCE_W = 130;
const SOURCE_H = 90;
const SOURCE_OUT_X = SOURCE_X + SOURCE_W; // 150 — where flow lines leave the source icon
const SOURCE_LABEL_X = SOURCE_X + SOURCE_W + 14; // 164
const ELDC_X = 600;
const ELDC_W = 200;
const ELDC_H = 280;
const ELDC_OUT_X = ELDC_X + ELDC_W; // 800 — where flow lines leave the ELDC toward loads
const LOAD_X = 1100;
const LOAD_W = 140;
const LOAD_H = 124;
const LOAD_LABEL_X = LOAD_X + LOAD_W + 14; // 1254

// Source row centers — evenly distributed between top (50) and bottom (450).
const PV_Y = 72;
const BS_Y = 192;
const GR_Y = 312;
const GN_Y = 432;

// Load row centers — evenly distributed.
const LT_Y = 150;
const LB_Y = 370;

export const NODES = {
  pv: {
    key: "pv",
    kind: "source",
    label: "PV",
    x: SOURCE_X,
    y: PV_Y - SOURCE_H / 2,
    width: SOURCE_W,
    height: SOURCE_H,
    labelX: SOURCE_LABEL_X,
    labelY: PV_Y - 34,
    anchorOut: { x: SOURCE_X + SOURCE_W, y: PV_Y },
  },
  bess: {
    key: "bess",
    kind: "source",
    label: "BESS",
    x: SOURCE_X,
    y: BS_Y - SOURCE_H / 2,
    width: SOURCE_W,
    height: SOURCE_H,
    labelX: SOURCE_LABEL_X,
    labelY: BS_Y - 34,
    anchorOut: { x: SOURCE_X + SOURCE_W, y: BS_Y },
  },
  grid: {
    key: "grid",
    kind: "source",
    label: "Grid",
    x: SOURCE_X,
    y: GR_Y - SOURCE_H / 2,
    width: SOURCE_W,
    height: SOURCE_H,
    labelX: SOURCE_LABEL_X,
    labelY: GR_Y - 34,
    anchorOut: { x: SOURCE_X + SOURCE_W, y: GR_Y },
  },
  generator: {
    key: "generator",
    kind: "source",
    label: "Generator",
    x: SOURCE_X,
    y: GN_Y - SOURCE_H / 2,
    width: SOURCE_W,
    height: SOURCE_H,
    labelX: SOURCE_LABEL_X,
    labelY: GN_Y - 34,
    anchorOut: { x: SOURCE_X + SOURCE_W, y: GN_Y },
  },
  eldc: {
    key: "eldc",
    kind: "center",
    label: "ELDC",
    x: ELDC_X,
    y: 100,
    width: ELDC_W,
    height: ELDC_H,
    // Left-side entry anchors spread vertically so source lines enter at
    // different heights without overlapping on the ELDC left edge.
    anchorInPv: { x: ELDC_X, y: 170 },
    anchorInBess: { x: ELDC_X, y: 200 },
    anchorInGrid: { x: ELDC_X, y: 280 },
    anchorInGen: { x: ELDC_X, y: 340 },
    // Right-side exit anchors feed the two load rows.
    anchorOutTop: { x: ELDC_X + ELDC_W, y: 200 },
    anchorOutBot: { x: ELDC_X + ELDC_W, y: 310 },
  },
  loadTop: {
    key: "loadTop",
    kind: "load",
    label: "Loads",
    x: LOAD_X,
    y: LT_Y - LOAD_H / 2,
    width: LOAD_W,
    height: LOAD_H,
    valueLabelX: LOAD_LABEL_X,
    valueLabelY: LT_Y - 34,
    captionX: LOAD_LABEL_X,
    captionY: LT_Y + LOAD_H / 2 + 24,
    anchorIn: { x: LOAD_X, y: LT_Y },
  },
  loadBottom: {
    key: "loadBottom",
    kind: "load",
    label: "Loads",
    x: LOAD_X,
    y: LB_Y - LOAD_H / 2,
    width: LOAD_W,
    height: LOAD_H,
    valueLabelX: LOAD_LABEL_X,
    valueLabelY: LB_Y - 34,
    captionX: LOAD_LABEL_X,
    captionY: LB_Y + LOAD_H / 2 + 24,
    anchorIn: { x: LOAD_X, y: LB_Y },
  },
};

// ELDC title block — centered below the machine illustration.
export const ELDC_TITLE = {
  centerX: ELDC_X + ELDC_W / 2, // 660
  titleY: 100 + ELDC_H + 24,    // 404
  subY: 100 + ELDC_H + 46,    // 426
};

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

// Path grammar: each path starts at the source's anchorOut, runs horizontally
// toward the ELDC left edge, bends with a 30-unit rounded corner, then
// descends/ascends to its ELDC entry anchor. The Q (quadratic Bezier) segment
// produces a smooth corner that looks clean on TV.
const CORNER = 30;

export const EDGES = [
  {
    id: "pv-eldc",
    colorKey: "pv",
    sourceKey: "pv",
    fromNode: "pv",
    toNode: "eldc",
    d: `M ${SOURCE_OUT_X} ${PV_Y} H ${ELDC_X - CORNER} Q ${ELDC_X} ${PV_Y} ${ELDC_X} ${PV_Y + CORNER} V 170`,
  },
  {
    id: "bess-eldc",
    colorKey: "bess",
    sourceKey: "bess",
    fromNode: "bess",
    toNode: "eldc",
    d: `M ${SOURCE_OUT_X} ${BS_Y} H ${ELDC_X - CORNER} Q ${ELDC_X} ${BS_Y} ${ELDC_X} 200`,
  },
  {
    id: "grid-eldc",
    colorKey: "grid",
    sourceKey: "grid",
    fromNode: "grid",
    toNode: "eldc",
    d: `M ${SOURCE_OUT_X} ${GR_Y} H ${ELDC_X - CORNER} Q ${ELDC_X} ${GR_Y} ${ELDC_X} ${GR_Y - CORNER} V 280`,
  },
  {
    id: "generator-eldc",
    colorKey: "generator",
    sourceKey: "generator",
    fromNode: "generator",
    toNode: "eldc",
    d: `M ${SOURCE_OUT_X} ${GN_Y} H ${ELDC_X - CORNER} Q ${ELDC_X} ${GN_Y} ${ELDC_X} ${GN_Y - CORNER} V 340`,
  },
  {
    id: "eldc-loadTop",
    colorKey: "loadTop",
    sourceKey: null,
    fromNode: "eldc",
    toNode: "loadTop",
    d: `M ${ELDC_OUT_X} 200 H ${LOAD_X - CORNER} Q ${LOAD_X} 200 ${LOAD_X} ${200 - CORNER} V ${LT_Y}`,
  },
  {
    id: "eldc-loadBottom",
    colorKey: "loadBottom",
    sourceKey: null,
    fromNode: "eldc",
    toNode: "loadBottom",
    d: `M ${ELDC_OUT_X} 310 H ${LOAD_X - CORNER} Q ${LOAD_X} 310 ${LOAD_X} ${310 + CORNER} V ${LB_Y}`,
  },
];

export const SPEED = {
  minDurationMs: 3500,
  maxDurationMs: 8500,
  referenceKw: 20,
};
