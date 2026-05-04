import { NODE_POSITIONS, EDGE_DEFS } from "./powerflow/layout";

export function buildDgFlowGraph(dgPowerFlow) {
  const { generator = {}, eldc = {}, loads = {} } = dgPowerFlow || {};

  const nodes = [
    {
      id: "generator",
      type: "source",
      position: NODE_POSITIONS.generator,
      data: {
        nodeKey: "generator",
        label: generator.label || "Generator",
        kw: generator.kw ?? 0,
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
    const sourceKw = def.sourceKey === "generator" ? (generator.kw ?? 0) : (loads.kw ?? 0);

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
