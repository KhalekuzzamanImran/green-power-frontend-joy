import { useEffect, useMemo, useRef } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { solarPowerFlow } from "../data/solarMockData";
import { SolarSourceNode } from "./powerflow/nodes/SolarSourceNode";
import { SolarEldcNode } from "./powerflow/nodes/SolarEldcNode";
import { SolarLoadNode } from "./powerflow/nodes/SolarLoadNode";
import { AnimatedFlowEdge } from "./powerflow/edges/AnimatedFlowEdge";
import { usePvTelemetry } from "../../monitoring/hooks/usePvTelemetry";

/* ── LAYOUT & UTILS ────────────────────────────────────────── */

const NODE_POSITIONS = {
  pv: { x: -500, y: 150 },
  eldc: { x: 0, y: 90 },
  load: { x: 500, y: 120 },
};

const EDGE_DEFS = [
  {
    id: "pv-eldc",
    source: "pv",
    target: "eldc",
    sourceHandle: "source-right",
    targetHandle: "target-pv",
    colorKey: "pv",
    sourceKey: "pv"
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

function buildSolarFlowGraph(flowData) {
  const { pv = {}, eldc = {}, loads = {} } = flowData || {};

  const nodes = [
    {
      id: "pv",
      type: "source",
      position: NODE_POSITIONS.pv,
      data: {
        nodeKey: "pv",
        label: pv.label || "PV",
        kw: pv.kw ?? 0,
        status: pv.status ?? "online",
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
    const sourceKw = def.sourceKey === "pv" ? (pv.kw ?? 0) : (loads.kw ?? 0);
    const sourceStatus = def.sourceKey === "pv" ? (pv.status ?? "online") : "online";
    return {
      id: def.id,
      source: def.source,
      target: def.target,
      sourceHandle: def.sourceHandle,
      targetHandle: def.targetHandle,
      type: "animatedFlow",
      data: {
        colorKey: def.colorKey,
        status: sourceStatus,
        kw: sourceKw,
        direction: "forward",
      },
    };
  });

  return { nodes, edges };
}

/* ── COMPONENT ─────────────────────────────────────────────── */

const nodeTypes = {
  source: SolarSourceNode,
  eldc: SolarEldcNode,
  load: SolarLoadNode,
};

const edgeTypes = {
  animatedFlow: AnimatedFlowEdge,
};

const defaultEdgeOptions = {
  type: "animatedFlow",
};

const FIT_VIEW_OPTIONS = { padding: 0.15 };

function FitViewOnResize({ containerRef }) {
  const { fitView } = useReactFlow();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        fitView({ padding: 0.15, duration: 200 });
      });
    });
    observer.observe(node);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [containerRef, fitView]);

  return null;
}

export function SolarPowerFlowBoard() {
  const chartRef = useRef(null);
  const { pvKw, pvStatus } = usePvTelemetry();

  const flowData = useMemo(() => {
    return {
      ...solarPowerFlow,
      pv: {
        ...solarPowerFlow.pv,
        kw: pvKw,
        status: pvStatus,
      },
    };
  }, [pvKw, pvStatus]);

  const { nodes, edges } = useMemo(
    () => buildSolarFlowGraph(flowData),
    [flowData]
  );

  return (
    <div className="solar-pflow-card solar-pflow">
      <div className="solar-pflow-header">
        <div className="solar-pflow-title">
          <h3>Power Flow Diagram</h3>
          <p>Real-time data flow</p>
        </div>

        <div className="solar-status-pills">
          {solarPowerFlow.status.map((pill) => (
            <div
              key={pill.key}
              className="solar-status-pill"
              style={{ background: pill.bg }}
            >
              <span className="solar-status-pill__label">{pill.label}</span>
              <span className="solar-status-pill__value">{pill.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div ref={chartRef} className="solar-pflow-diagram">
        <ReactFlowProvider>
          <FitViewOnResize containerRef={chartRef} />
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            fitView
            fitViewOptions={FIT_VIEW_OPTIONS}
            minZoom={0.1}
            nodesDraggable={false}
            nodesConnectable={false}
            nodesFocusable={false}
            edgesFocusable={false}
            elementsSelectable={false}
            panOnDrag={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            proOptions={{ hideAttribution: true }}
          />
        </ReactFlowProvider>
      </div>
    </div>
  );
}
