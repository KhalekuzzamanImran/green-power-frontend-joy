import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import React from "react";

export function GridKpiCard({ data }) {
  const { label, value, note, delta, variant } = data;
  
  const isDown = delta < 0;
  const absDelta = Math.abs(delta).toFixed(1);
  const DeltaIcon = isDown ? ArrowDownRight : ArrowUpRight;
  const deltaColorClass = isDown ? "grid-kpi-card__delta--down" : "grid-kpi-card__delta--up";
  const variantClass = variant === "green" ? "grid-kpi-card--green" : "";

  return (
    <article className={`grid-kpi-card ${variantClass}`}>
      <div className="grid-kpi-card__header">
        <h4 className="grid-kpi-card__label">{label}</h4>
        {delta !== undefined && (
          <span className={`grid-kpi-card__delta ${deltaColorClass}`}>
            <DeltaIcon size={12} strokeWidth={3} />
            {absDelta}%
          </span>
        )}
      </div>
      <div className="grid-kpi-card__value">{value}</div>
      <div className="grid-kpi-card__note">{note}</div>
    </article>
  );
}
