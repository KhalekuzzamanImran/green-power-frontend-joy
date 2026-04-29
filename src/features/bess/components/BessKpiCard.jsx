import { TrendingDown, TrendingUp } from "lucide-react";
import clsx from "clsx";

/**
 * BESS KPI Card — matches Figma `s_card` node.
 * - White card with colored left border
 * - Bricolage Grotesque font
 * - Yellow (#dabb06) or green (#15803d) value
 * - Delta badge with trending arrow
 */
export function BessKpiCard({ label, value, note, delta, variant = "yellow" }) {
  const isDown = delta < 0;

  return (
    <div
      className={clsx(
        "bess-kpi-card",
        variant === "green" && "bess-kpi-card--green",
      )}
    >
      <div className="bess-kpi-card__header">
        <span className="bess-kpi-card__label">{label}</span>
        <span
          className={clsx(
            "bess-kpi-card__delta",
            isDown ? "bess-kpi-card__delta--down" : "bess-kpi-card__delta--up",
          )}
        >
          {isDown ? (
            <TrendingDown style={{ width: "0.9em", height: "0.9em" }} aria-hidden />
          ) : (
            <TrendingUp style={{ width: "0.9em", height: "0.9em" }} aria-hidden />
          )}
          {Math.abs(delta).toFixed(1)}%
        </span>
      </div>

      <div className="bess-kpi-card__value">{value}</div>

      {note ? <span className="bess-kpi-card__note">{note}</span> : null}
    </div>
  );
}
