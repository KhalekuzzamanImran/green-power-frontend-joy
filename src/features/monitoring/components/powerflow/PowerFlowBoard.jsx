import { useMemo } from "react";
import { ReactFlow, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { useMonitoringData } from "../../hooks/useMonitoringData";
import { buildFlowGraph } from "./telemetryUtils";
import { TopStatStrip } from "./TopStatStrip";
import { InverterSelector } from "./InverterSelector";
import { SourceNode } from "./nodes/SourceNode";
import { EldcNode } from "./nodes/EldcNode";
import { LoadNode } from "./nodes/LoadNode";
import { AnimatedFlowEdge } from "./edges/AnimatedFlowEdge";

const nodeTypes = {
  source: SourceNode,
  eldc: EldcNode,
  load: LoadNode,
};

const edgeTypes = {
  animatedFlow: AnimatedFlowEdge,
};

// Default edge options — smoothstep-like behavior is handled by the custom edge.
const defaultEdgeOptions = {
  type: "animatedFlow",
};

export function PowerFlowBoard() {
  const { data } = useMonitoringData();
  const { powerFlow } = data;

  const { nodes, edges } = useMemo(
    () => buildFlowGraph(powerFlow),
    [powerFlow]
  );

  return (
    <div
      className="monitoring-card flex h-full min-h-0 min-w-0 flex-col"
      style={{ padding: "clamp(8px, 1vw, 20px)" }}
    >
      <div
        className="flex items-start justify-between"
        style={{
          gap: "clamp(8px, 1vw, 20px)",
          paddingBottom: "clamp(6px, 0.6vw, 14px)",
        }}
      >
        <div className="flex items-center" style={{ gap: "clamp(8px, 1vw, 20px)" }}>
          <div>
            <h3 className="text-fluid-lg font-semibold text-gp-slate-800">
              Power Flow Diagram
            </h3>
            <p className="text-fluid-xs text-gp-slate-500">Real-time data flow</p>
          </div>
          <InverterSelector value={powerFlow.inverterFilter} />
        </div>
        <TopStatStrip kpis={powerFlow.kpis} />
      </div>

      <div className="relative flex-1 min-h-0" style={{ minHeight: "clamp(200px, 30vh, 600px)" }}>
        <ReactFlowProvider>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            fitView
            fitViewOptions={{ padding: 0.1 }}
            /* ── Disable all interactivity ────────────────────────── */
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
            /* ── Hide default controls / attribution ──────────────── */
            proOptions={{ hideAttribution: true }}
          />
        </ReactFlowProvider>
      </div>
    </div>
  );
}
