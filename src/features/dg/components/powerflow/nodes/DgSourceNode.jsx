import { Handle, Position } from "@xyflow/react";
import genIcon from "../../../assets/generator.svg";

export function DgSourceNode({ data }) {
  const { label, kw, status } = data;
  const isOffline = status === "offline";
  const isWarning = status === "warning";
  const labelColor = isWarning ? "#c2410c" : "#111827";

  return (
    <div
      className="flex items-center mr-[-120px]"
      style={{
        gap: "clamp(8px, 1.6cqw, 16px)",
        opacity: isOffline ? 0.55 : 1,
        filter: isOffline ? "grayscale(100%)" : "none",
      }}
    >
      <img
        src={genIcon}
        alt={label}
        style={{
          width: "clamp(48px, 240px, 1000px)",
          height: "clamp(48px, 200px, 1000px)",
          objectFit: "contain",
        }}
        draggable={true}
      />
      <div className="flex flex-col mb-[70px]">
        <span
          className="text-fluid-base"
          style={{
            fontWeight: 700,
            fontFamily: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
            color: labelColor,
            lineHeight: 1.2,
          }}
        >
          {label}
        </span>
        <span
          className="text-fluid-base"
          style={{
            fontFamily: "'Segoe UI', sans-serif",
            color: "#1f2937",
            lineHeight: 1.3,
          }}
        >
          {(kw ?? 0).toFixed(1)} KW
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="source-right"
        style={{ opacity: 0, pointerEvents: "none" }}
      />
    </div>
  );
}
