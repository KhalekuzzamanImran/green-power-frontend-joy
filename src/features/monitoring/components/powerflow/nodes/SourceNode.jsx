import { Handle, Position } from "@xyflow/react";

const ICONS = {
  pv: "/assets/monitoring/powerflow/pv.svg",
  bess: "/assets/monitoring/powerflow/bess.svg",
  grid: "/assets/monitoring/powerflow/grid.svg",
  generator: "/assets/monitoring/powerflow/generator.svg",
};

export function SourceNode({ data }) {
  const { nodeKey, label, kw, status } = data;
  const href = ICONS[nodeKey];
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
        src={href}
        alt={label}
        style={{
          width: "clamp(48px, 140px, 1000px)",
          height: "clamp(48px, 100px, 1000px)",
          objectFit: "contain",
        }}
        draggable={false}
      />
      <div className="flex flex-col mb-[62px]">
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
            fontSize: "28px",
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
        style={{ top: "60%", opacity: 0, pointerEvents: "none" }}
      />
    </div>
  );
}
