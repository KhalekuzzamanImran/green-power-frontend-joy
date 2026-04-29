import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import React from "react";

export function SolarKpiCard({ data }) {
  const { label, value, note, delta, variant } = data;
  
  const isDown = delta < 0;
  const absDelta = Math.abs(delta).toFixed(1);
  const DeltaIcon = isDown ? ArrowDownRight : ArrowUpRight;
  const deltaColorClass = isDown ? "solar-kpi-card__delta--down" : "solar-kpi-card__delta--up";
  
  // Custom text color for value based on variant if needed
  const valueStyle = variant === "orange" ? { color: "#dabb06" } : {};

  return (
    <article className="solar-kpi-card">
      <div className="solar-kpi-card__header">
        <h4 className="solar-kpi-card__label">{label}</h4>
        {delta !== undefined && (
          <span className={`solar-kpi-card__delta ${deltaColorClass}`}>
            <DeltaIcon size={12} strokeWidth={3} />
            {absDelta}%
          </span>
        )}
      </div>
      <div className="solar-kpi-card__value" style={valueStyle}>{value}</div>
      <div className="solar-kpi-card__note">{note}</div>
    </article>
  );
}
