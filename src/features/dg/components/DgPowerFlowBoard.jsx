import { useEffect, useMemo, useRef } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { dgPowerFlow } from "../data/dgMockData";
import { SourceNode } from "../../monitoring/components/powerflow/nodes/SourceNode";
import { EldcNode } from "../../monitoring/components/powerflow/nodes/EldcNode";
import { LoadNode } from "../../monitoring/components/powerflow/nodes/LoadNode";
import { AnimatedFlowEdge } from "../../monitoring/components/powerflow/edges/AnimatedFlowEdge";

/* ── LAYOUT & UTILS ────────────────────────────────────────── */

const NODE_POSITIONS = {
  generator: { x: -50, y: 150 },
  eldc: { x: 350, y: 150 },
  load: { x: 750, y: 150 },
};

const EDGE_DEFS = [
  { 
    id: "generator-eldc", 
    source: "generator", 
    target: "eldc", 
    sourceHandle: "source-right", 
    targetHandle: "target-generator", // ensure ELDC node handles this correctly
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

function buildDgFlowGraph(flowData) {
  const { generator = {}, eldc = {}, loads = {} } = flowData || {};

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

/* ── COMPONENT ─────────────────────────────────────────────── */

const nodeTypes = {
  source: SourceNode,
  eldc: EldcNode,
  load: LoadNode,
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

export function DgPowerFlowBoard() {
  const chartRef = useRef(null);

  const { nodes, edges } = useMemo(
    () => buildDgFlowGraph(dgPowerFlow),
    []
  );

  return (
    <div className="dg-pflow-card dg-pflow">
      <div className="dg-pflow-header">
        <div className="dg-pflow-title">
          <h3>Power Flow Diagram</h3>
          <p>Real-time data flow</p>
        </div>
        
        <div className="dg-status-pills">
          {dgPowerFlow.status.map((pill) => (
            <div
              key={pill.key}
              className="dg-status-pill"
              style={{ background: pill.bg }}
            >
              <span className="dg-status-pill__label">{pill.label}</span>
              <span className="dg-status-pill__value">{pill.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div ref={chartRef} className="dg-pflow-diagram">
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
