import { useMemo } from "react";

import { useMonitoringData } from "../../hooks/useMonitoringData";
import { buildFlowGraph } from "./telemetryUtils";
import { PowerFlowSvg } from "./PowerFlowSvg";
import { TopStatStrip } from "./TopStatStrip";
import { InverterSelector } from "./InverterSelector";

export function PowerFlowBoard() {
  const { data } = useMonitoringData();
  const { powerFlow } = data;

  const { nodes, edges } = useMemo(() => buildFlowGraph(powerFlow), [powerFlow]);

  return (
    <div className="monitoring-card flex h-full min-h-0 min-w-0 flex-col p-4">
      <div className="flex items-start justify-between gap-4 pb-3">
        <div className="flex items-center gap-4">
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

      <div className="relative flex-1 min-h-0">
        <PowerFlowSvg nodes={nodes} edges={edges} />
      </div>
    </div>
  );
}
