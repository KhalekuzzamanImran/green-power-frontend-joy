import { useEffect, useMemo, useRef } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { dgPowerFlow } from "../data/dgMockData";
import { buildDgFlowGraph } from "./DgPowerFlowUtils";
import { DgSourceNode } from "./powerflow/nodes/DgSourceNode";
import { DgEldcNode } from "./powerflow/nodes/DgEldcNode";
import { DgLoadNode } from "./powerflow/nodes/DgLoadNode";
import { AnimatedFlowEdge } from "./powerflow/edges/AnimatedFlowEdge";

const nodeTypes = {
  source: DgSourceNode,
  eldc: DgEldcNode,
  load: DgLoadNode,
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
