import clsx from "clsx";

export function KpiCard({ className, children }) {
  return (
    <div
      className={clsx(
        "monitoring-card relative flex min-h-0 min-w-0 flex-col",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DeltaBadge({ value, inverse = false }) {
  const isDown = value < 0;
  const positive = inverse ? isDown : !isDown;
  const tone = positive ? "text-gp-emerald-600" : "text-gp-red-600";
  const arrow = isDown ? "\u2193" : "\u2191";
  const magnitude = Math.abs(value).toFixed(1);
  return (
    <span className={clsx("text-[11px] font-bold leading-none", tone)}>
      {arrow}
      {magnitude}%
    </span>
  );
}
