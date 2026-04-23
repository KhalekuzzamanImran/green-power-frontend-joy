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
        width: 70,
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        style={{ opacity: 0, pointerEvents: "none" }}
      />

      {/* Total Load label + value — top right */}
      <div
        style={{
          alignSelf: "flex-end",
          textAlign: "right",
          marginBottom: 4,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontFamily: "'Segoe UI', sans-serif",
            color: "#475569",
            lineHeight: 1.2,
          }}
        >
          Total Load
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
            color: "#059669",
            lineHeight: 1.2,
          }}
        >
          {(kw ?? 0).toFixed(1)}
          <span style={{ fontSize: 12, fontWeight: 600 }}> kW</span>
        </div>
      </div>

      {/* Load icon — centered */}
      <img
        src="/assets/monitoring/powerflow/load.svg"
        alt="Load"
        style={{ width: 80, height: 80, objectFit: "contain" }}
        draggable={false}
      />

      {/* "Loads" label — bottom right */}
      <div
        style={{
          alignSelf: "flex-end",
          fontSize: 14,
          fontWeight: 700,
          fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
          color: "#059669",
          marginTop: 4,
        }}
      >
        Loads
      </div>
    </div>
  );
}
