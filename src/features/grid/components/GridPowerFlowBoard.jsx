import { useEffect, useMemo, useRef } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { gridPowerFlow } from "../data/gridMockData";
import { buildGridFlowGraph } from "./GridPowerFlowUtils";
import { GridSourceNode } from "./powerflow/nodes/GridSourceNode";
import { GridEldcNode } from "./powerflow/nodes/GridEldcNode";
import { GridLoadNode } from "./powerflow/nodes/GridLoadNode";
import { AnimatedFlowEdge } from "./powerflow/edges/AnimatedFlowEdge";

const nodeTypes = {
  source: GridSourceNode,
  eldc: GridEldcNode,
  load: GridLoadNode,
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

export function GridPowerFlowBoard() {
  const chartRef = useRef(null);

  const { nodes, edges } = useMemo(
    () => buildGridFlowGraph(gridPowerFlow),
    []
  );

  return (
    <div className="grid-pflow-card grid-pflow">
      <div className="grid-pflow-header">
        <div className="grid-pflow-title">
          <h3>Power Flow Diagram</h3>
          <p>Real-time data flow</p>
        </div>
        
        <div className="grid-status-pills">
          {gridPowerFlow.status.map((pill) => (
            <div
              key={pill.key}
              className="grid-status-pill"
              style={{ background: pill.bg }}
            >
              <span className="grid-status-pill__label">{pill.label}</span>
              <span className="grid-status-pill__value">{pill.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div ref={chartRef} className="grid-pflow-diagram">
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
