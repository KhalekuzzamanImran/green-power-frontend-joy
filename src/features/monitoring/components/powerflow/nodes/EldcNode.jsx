import { Handle, Position } from "@xyflow/react";

export function EldcNode({ data }) {
  const isOffline = data.status === "offline";

  return (
    <div
      className="flex flex-col items-center mr-[-100px] ml-[-40px]"
      style={{
        opacity: isOffline ? 0.55 : 1,
        filter: isOffline ? "grayscale(100%)" : "none",
      }}
    >
      <img
        src="/assets/monitoring/powerflow/eldc.svg"
        alt="ELDC"
        style={{ width: 140, height: 180, objectFit: "contain" }}
        draggable={false}
      />
      <div className="mt-2 text-center">
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
            color: "#101828",
          }}
        >
          ELDC
        </div>
        <div
          style={{
            fontSize: 12,
            fontFamily: "'Segoe UI', sans-serif",
            color: "#586578",
          }}
        >
          (Economic Load Dispatch Center)
        </div>
      </div>

      {/* Left-side target handles — staggered vertically to receive 4 source lines */}
      <Handle
        type="target"
        position={Position.Left}
        id="target-pv"
        style={{ top: "18%", opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="target-bess"
        style={{ top: "32%", opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="target-grid"
        style={{ top: "52%", opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="target-gen"
        style={{ top: "68%", opacity: 0, pointerEvents: "none" }}
      />

      {/* Right-side source handles — feed the two load nodes */}
      <Handle
        type="source"
        position={Position.Right}
        id="source-top"
        style={{ top: "32%", opacity: 0, pointerEvents: "none" }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="source-bottom"
        style={{ top: "60%", opacity: 0, pointerEvents: "none" }}
      />
    </div>
  );
}
