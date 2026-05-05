import { Handle, Position } from "@xyflow/react";

export function LoadNode({ data }) {
  const { kw, status } = data;
  const isOffline = status === "offline";

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: isOffline ? 0.55 : 1,
        filter: isOffline ? "grayscale(100%)" : "none",
        width: "clamp(72px, 14cqw, 140px)",
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        style={{ opacity: 0, pointerEvents: "none", marginRight: "-120px", top: "60%" }}
      />

      {/* Total Load label + value — top right */}
      <div
        style={{
          alignSelf: "flex-end",
          textAlign: "right",
        }}
      >
        <div
          className="text-fluid-xs"
          style={{
            fontSize: "26px",
            fontFamily: "'Segoe UI', sans-serif",
            color: "#475569",
            lineHeight: 1.2,
          }}
        >
          Total Load
        </div>
        <div
          className="text-fluid-lg"
          style={{
            fontSize: "35px",
            fontWeight: 700,
            fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
            color: "#059669",
            lineHeight: 1.2,
          }}
        >
          {(kw ?? 0).toFixed(1)}
          <span className="text-fluid-xs" style={{ fontWeight: 600 }}> kW</span>
        </div>
      </div>

      {/* Load icon — centered */}
      <img
        src="/assets/monitoring/powerflow/load.svg"
        alt="Load"
        style={{
          width: "clamp(56px, 220px, 1000px)",
          height: "clamp(56px, 150px, 1000px)",
          objectFit: "contain",
        }}
        draggable={false}
      />

      {/* "Loads" label — bottom right */}
      <div
        className="text-fluid-base"
        style={{
          alignSelf: "flex-end",
          fontWeight: 700,
          fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
          color: "#059669",
        }}
      >
        Loads
      </div>
    </div>
  );
}
