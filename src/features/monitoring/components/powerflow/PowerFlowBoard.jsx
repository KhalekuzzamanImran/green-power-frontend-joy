import { useEffect, useMemo, useRef } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { useMonitoringData } from "../../hooks/useMonitoringData";
import { usePvTelemetry } from "../../hooks/usePvTelemetry";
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

const FIT_VIEW_OPTIONS = { padding: 0.15 };

// Re-runs ReactFlow's fitView whenever the chart container resizes. ReactFlow's
// `fitView` prop only fits on mount; without this, a window resize leaves the
// previously-fitted diagram visibly overflowing.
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

export function PowerFlowBoard() {
  const { data } = useMonitoringData();
  const { powerFlow } = data;
  const chartRef = useRef(null);

  // Hook into live PV telemetry from WebSocket
  const { pvKw, pvStatus } = usePvTelemetry();

  // Merge live PV data into the existing powerFlow structure
  const mergedPowerFlow = useMemo(() => {
    if (!powerFlow) return null;
    return {
      ...powerFlow,
      sources: {
        ...powerFlow.sources,
        pv: {
          ...powerFlow.sources.pv,
          kw: pvKw,
          status: pvStatus,
        },
      },
    };
  }, [powerFlow, pvKw, pvStatus]);

  const { nodes, edges } = useMemo(() => {
    if (!mergedPowerFlow) return { nodes: [], edges: [] };
    return buildFlowGraph(mergedPowerFlow);
  }, [mergedPowerFlow]);

  return (
    <div
      className="monitoring-card cq-card flex h-full min-h-0 min-w-0 flex-col"
      style={{ padding: "clamp(8px, 1vw, 20px)" }}
    >
      <div
        className="pf-header flex items-center justify-between"
        style={{
          gap: "clamp(8px, 1vw, 20px)",
          paddingBottom: "clamp(6px, 0.6vw, 14px)",
        }}
      >
        <div className="flex min-w-0 items-center" style={{ gap: "clamp(8px, 1vw, 20px)" }}>
          <div className="min-w-0">
            <h3 className="text-fluid-lg font-semibold text-gp-slate-800">
              Power Flow Diagram
            </h3>
            <p className="pf-subtitle text-fluid-xs text-gp-slate-500">Real-time data flow</p>
          </div>
          <InverterSelector value={powerFlow.inverterFilter} />
        </div>
        <div className="pf-stat-strip min-w-0">
          <TopStatStrip kpis={powerFlow.kpis} />
        </div>
      </div>

      <div ref={chartRef} className="pf-diagram relative flex-1 min-h-0" style={{ minHeight: "clamp(180px, 28vh, 600px)" }}>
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
