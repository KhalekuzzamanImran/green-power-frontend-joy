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
        style={{
          width: "clamp(100px, 250px, 1000px)",
          // height: "clamp(100px, 20cqw, 170px)",
          height: "clamp(100px, 350px, 1000px)",
          objectFit: "contain",
        }}
        draggable={false}
      />
      <div className="text-center" style={{ marginTop: "clamp(4px, 0.4vw, 10px)" }}>
        <div
          className="text-fluid-lg"
          style={{
            fontWeight: 700,
            fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
            color: "#101828",
          }}
        >
          ELDC
        </div>
        <div
          className="text-fluid-xs"
          style={{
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
