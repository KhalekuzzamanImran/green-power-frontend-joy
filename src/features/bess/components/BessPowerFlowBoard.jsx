import { useEffect, useMemo, useRef } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { bessPowerFlow } from "../data/bessMockData";
import { buildBessFlowGraph } from "./BessPowerFlowUtils";
import { SourceNode } from "../../monitoring/components/powerflow/nodes/SourceNode";
import { EldcNode } from "../../monitoring/components/powerflow/nodes/EldcNode";
import { LoadNode } from "../../monitoring/components/powerflow/nodes/LoadNode";
import { AnimatedFlowEdge } from "../../monitoring/components/powerflow/edges/AnimatedFlowEdge";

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

export function BessPowerFlowBoard() {
  const chartRef = useRef(null);

  const { nodes, edges } = useMemo(
    () => buildBessFlowGraph(bessPowerFlow),
    []
  );

  return (
    <div className="bess-pflow-card bess-pflow">
      <div className="bess-pflow-header">
        <div className="bess-pflow-title">
          <h3>Power Flow Diagram</h3>
          <p>Real-time data flow</p>
        </div>
        
        <div className="bess-status-pills">
          {bessPowerFlow.status.map((pill) => (
            <div
              key={pill.key}
              className="bess-status-pill"
              style={{ background: pill.gradient }}
            >
              <span className="bess-status-pill__label">{pill.label}</span>
              <span className="bess-status-pill__value">{pill.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div ref={chartRef} className="bess-pflow-diagram">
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
