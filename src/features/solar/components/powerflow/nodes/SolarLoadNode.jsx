import { Handle, Position } from "@xyflow/react";
import loadIcon from "../../../assets/load.svg";

export function SolarLoadNode({ data }) {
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
        // width: "clamp(72px, 14cqw, 140px)",
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        style={{ opacity: 0, pointerEvents: "none" }}
      />

      <div
        style={{
          alignSelf: "flex-end",
          textAlign: "right",
        }}
      >
        <div
          className="text-fluid-xs"
          style={{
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

      <img
        src={loadIcon}
        alt="Load"
        style={{
          width: "clamp(48px, 340px, 1000px)",
          height: "clamp(48px, 200px, 1000px)",
          objectFit: "contain",
          marginLeft: "-60px"
        }}
        draggable={false}
      />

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
