import { Handle, Position } from "@xyflow/react";
import eldcIcon from "../../../assets/eldc.svg";

export function SolarEldcNode({ data }) {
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
        src={eldcIcon}
        alt="ELDC"
        style={{
          width: "clamp(100px, 250px, 1000px)",
          height: "clamp(100px, 250px, 1000px)",
          objectFit: "contain",
        }}
        draggable={false}
      />
      <div className="text-center" style={{ marginTop: "clamp(2px, 0.4vw, 4px)" }}>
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
        {/* <div
          className="text-fluid-xs"
          style={{
            fontFamily: "'Segoe UI', sans-serif",
            color: "#586578",
          }}
        >
          (Economic Load Dispatch Center)
        </div> */}
      </div>

      <Handle
        type="target"
        position={Position.Left}
        id="target-pv"
        style={{ top: "65%", opacity: 0, pointerEvents: "none" }}
      />

      <Handle
        type="source"
        position={Position.Right}
        id="source-top"
        style={{ top: "32%", opacity: 0, pointerEvents: "none" }}
      />
    </div>
  );
}
