import { NODE_POSITIONS, NODE_TYPES_MAP, EDGE_DEFS } from "./BessPowerFlowLayout";

export function buildBessFlowGraph(bessPowerFlow) {
  const { bess = {}, eldc = {}, loads = {} } = bessPowerFlow || {};

  const nodes = [
    {
      id: "bess",
      type: "source",
      position: NODE_POSITIONS.bess,
      data: {
        nodeKey: "bess",
        label: bess.label || "BESS",
        kw: bess.kw ?? 0,
        status: "online",
        direction: "forward",
      },
    },
    {
      id: "eldc",
      type: "eldc",
      position: NODE_POSITIONS.eldc,
      data: {
        status: "online",
      },
    },
    {
      id: "load",
      type: "load",
      position: NODE_POSITIONS.load,
      data: {
        kw: loads.kw ?? 0,
        status: "online",
      },
    },
  ];

  const edges = EDGE_DEFS.map((def) => {
    const sourceKw = def.sourceKey === "bess" ? (bess.kw ?? 0) : (loads.kw ?? 0);

    return {
      id: def.id,
      source: def.source,
      target: def.target,
      sourceHandle: def.sourceHandle,
      targetHandle: def.targetHandle,
      type: "animatedFlow",
      data: {
        colorKey: def.colorKey,
        status: "online",
        kw: sourceKw,
        direction: "forward",
      },
    };
  });

  return { nodes, edges };
}
