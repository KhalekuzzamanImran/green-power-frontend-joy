export const CHART_SERIES = [
  { key: "solar", label: "SOLAR", color: "#0c9b48" },
  { key: "bess", label: "BESS", color: "#f59e0b" },
  { key: "grid", label: "GRID", color: "#006fee" },
  { key: "dgSet", label: "DG SET", color: "#fa5656" },
];

export function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gp-slate-700">
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      {label}
    </span>
  );
}

export function ChartLegend() {
  return (
    <div className="flex items-center gap-3">
      {CHART_SERIES.map((s) => (
        <LegendDot key={s.key} color={s.color} label={s.label} />
      ))}
    </div>
  );
}

/**
 * Shared recharts tooltip — consistent look across every chart.
 * `unit` is appended after the value ("MW", "kWh", "%" …).
 */
export function ChartTooltip({ active, payload, label, unit = "", valueFormatter }) {
  if (!active || !payload?.length) return null;
  const rows = payload.filter((p) => p.value !== null && p.value !== undefined);
  if (!rows.length) return null;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "8px 12px",
        boxShadow: "0 6px 20px rgba(17,24,40,0.12)",
        fontSize: "11px",
        minWidth: "160px",
      }}
    >
      {label !== undefined && label !== "" ? (
        <div
          style={{
            fontWeight: 600,
            color: "#111827",
            marginBottom: "6px",
            fontSize: "11px",
          }}
        >
          {label}
        </div>
      ) : null}
      {rows.map((item) => {
        const color = item.color || item.fill || item.stroke;
        const formatted = valueFormatter
          ? valueFormatter(item.value, item)
          : typeof item.value === "number"
            ? item.value.toLocaleString(undefined, { maximumFractionDigits: 2 })
            : item.value;
        return (
          <div
            key={item.dataKey}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "2px 0",
            }}
          >
            <span
              style={{
                backgroundColor: color,
                width: 8,
                height: 8,
                borderRadius: 999,
                display: "inline-block",
                flexShrink: 0,
              }}
              aria-hidden
            />
            <span
              style={{
                color: "#586578",
                textTransform: "uppercase",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.03em",
              }}
            >
              {item.name || item.dataKey}
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontWeight: 700,
                color: "#111827",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formatted}
              {unit ? ` ${unit}` : ""}
            </span>
          </div>
        );
      })}
    </div>
  );
}
