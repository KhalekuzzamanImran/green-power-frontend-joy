import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import React from "react";

export function DgKpiCard({ data }) {
  const { label, value, note, delta } = data;
  
  const isDown = delta < 0;
  const absDelta = Math.abs(delta).toFixed(1);
  const DeltaIcon = isDown ? ArrowDownRight : ArrowUpRight;
  const deltaColorClass = isDown ? "dg-kpi-card__delta--down" : "dg-kpi-card__delta--up";

  return (
    <article className="dg-kpi-card">
      <div className="dg-kpi-card__header">
        <h4 className="dg-kpi-card__label">{label}</h4>
        {delta !== undefined && (
          <span className={`dg-kpi-card__delta ${deltaColorClass}`}>
            <DeltaIcon size={12} strokeWidth={3} />
            {absDelta}%
          </span>
        )}
      </div>
      <div className="dg-kpi-card__value">{value}</div>
      <div className="dg-kpi-card__note">{note}</div>
    </article>
  );
}
