import { Calendar, Fuel, MapPin, RadioTower, TrendingUp } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

const SITE_MAP_SRC = "/assets/monitoring/site/site-map.png";

const GRADIENTS = {
  navy: "linear-gradient(135deg, #002e6c 0%, #005ad2 100%)",
  red: "linear-gradient(140deg, #ba1a1a 3%, #fe6a6a 96%)",
  blue: "linear-gradient(-45deg, #3d79ff 0%, #001f79 100%)",
  green: "linear-gradient(140deg, #006a44 3%, #00d085 96%)",
};

function formatBdt(value) {
  return value.toLocaleString("en-IN");
}

/* ---------------- Left column: map + floating info cards ---------------- */

function FloatingInfo({ Icon, label, value, sizing = "lg" }) {
  const isSm = sizing === "sm";
  return (
    <div
      className="savings-floating-card flex items-center rounded-xl bg-white shadow-[0_0_20px_rgba(0,0,0,0.3)]"
      style={{
        gap: "clamp(6px, 3cqw, 12px)",
        padding: "clamp(5px, 3cqh, 10px) clamp(6px, 3cqw, 10px)",
        width: isSm ? "clamp(130px, 52%, 180px)" : "clamp(180px, 82%, 260px)",
      }}
    >
      <div
        className="savings-floating-icon grid shrink-0 place-items-center rounded-lg text-white"
        style={{
          width: isSm ? "clamp(22px, 14cqh, 34px)" : "clamp(32px, 24cqh, 52px)",
          height: isSm ? "clamp(22px, 14cqh, 34px)" : "clamp(32px, 24cqh, 52px)",
          backgroundImage: GRADIENTS.navy,
        }}
      >
        <Icon className="h-[55%] w-[55%]" aria-hidden />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className="savings-floating-label font-display text-[#6a7282]"
          style={{ fontSize: "clamp(10px, 10cqh, 15px)" }}
        >
          {label}
        </span>
        <span
          className="savings-floating-value font-display font-semibold text-[#101828] truncate"
          style={{ fontSize: "clamp(11px, 12cqh, 17px)", lineHeight: 1.2 }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

function LeftMapPanel({ site }) {
  return (
    <div className="savings-map-panel relative basis-[37.2%] shrink-0 overflow-hidden border-l-[7px] border-[#4f39f6]">
      {/* Map with rounded inset */}
      <div
        className="absolute overflow-hidden"
        style={{
          inset: "clamp(6px, 5cqh, 14px)",
          borderRadius: "clamp(10px, 9cqh, 22px)",
        }}
      >
        <img
          src={SITE_MAP_SRC}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating info cards */}
      <div
        className="relative flex h-full flex-col justify-between"
        style={{ padding: "clamp(10px, 8cqh, 20px)" }}
      >
        <FloatingInfo Icon={MapPin} label="Project Location" value={site.name} sizing="lg" />
        <FloatingInfo Icon={Calendar} label="COD" value={site.cod} sizing="sm" />
      </div>
    </div>
  );
}

/* ---------------- Middle column: DG + Grid Eqv. Savings ---------------- */

function SavingsRow({ Icon, gradient, label, amount, valueColor }) {
  return (
    <div className="flex items-center" style={{ gap: "clamp(8px, 4cqw, 14px)" }}>
      <div
        className="savings-row-icon grid shrink-0 place-items-center rounded-xl text-white"
        style={{
          width: "clamp(38px, 30cqh, 68px)",
          height: "clamp(38px, 30cqh, 68px)",
          backgroundImage: gradient,
        }}
      >
        <Icon
          className="text-white"
          style={{ width: "52%", height: "52%" }}
          strokeWidth={2.25}
          aria-hidden
        />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className="savings-row-label font-display font-bold uppercase tracking-[0.02em] text-[#3d4a41] whitespace-nowrap"
          style={{ fontSize: "clamp(10px, 8cqh, 16px)" }}
        >
          {label}
        </span>
        <span
          className="savings-row-amount font-display font-extrabold tabular-nums whitespace-nowrap"
          style={{
            color: valueColor,
            fontSize: "clamp(16px, 16cqh, 36px)",
            lineHeight: 1,
            marginTop: "clamp(2px, 1cqh, 6px)",
          }}
        >
          &#2547; {formatBdt(amount)}
        </span>
      </div>
    </div>
  );
}

function MiddlePanel({ savings }) {
  return (
    <div
      className="savings-middle-panel flex basis-[29%] shrink-0 flex-col justify-center border-l border-[#e4ffee]"
      style={{
        padding: "clamp(10px, 6cqh, 18px) clamp(12px, 5cqw, 22px)",
        gap: "clamp(10px, 12cqh, 28px)",
      }}
    >
      <SavingsRow
        Icon={Fuel}
        gradient={GRADIENTS.red}
        label="DG EQV. SAVINGS"
        amount={savings.dg}
        valueColor="#fa5656"
      />
      <SavingsRow
        Icon={RadioTower}
        gradient={GRADIENTS.blue}
        label="GRID EQV. SAVINGS"
        amount={savings.gridEquivalent}
        valueColor="#006fee"
      />
    </div>
  );
}

/* ---------------- Right column: Cumulative highlight ---------------- */

function CumulativePanel({ savings }) {
  return (
    <div
      className="savings-cumul-panel flex basis-[33.8%] shrink-0 flex-col items-center justify-center rounded-r-[10px]"
      style={{
        backgroundImage: "linear-gradient(180deg, #d8fff0 0%, #ffffff 100%)",
        padding: "clamp(10px, 6cqh, 20px) clamp(12px, 4cqw, 22px)",
        gap: "clamp(6px, 5cqh, 14px)",
      }}
    >
      <div
        className="savings-cumul-icon grid place-items-center rounded-xl text-white"
        style={{
          width: "clamp(28px, 20cqh, 52px)",
          height: "clamp(28px, 20cqh, 52px)",
          backgroundImage: GRADIENTS.green,
        }}
      >
        <TrendingUp className="h-[52%] w-[52%]" aria-hidden />
      </div>
      <span
        className="savings-cumulative-label font-display font-bold uppercase tracking-[0.04em] text-[#047857] text-center"
        style={{ fontSize: "clamp(10px, 8cqh, 16px)" }}
      >
        Cumulative Savings
      </span>
      <span
        className="savings-cumulative-value font-display font-extrabold tabular-nums text-[#008e35] whitespace-nowrap"
        style={{
          fontSize: "clamp(22px, 26cqh, 60px)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        &#2547; {formatBdt(savings.cumulative)}
      </span>
    </div>
  );
}

/* ---------------- Root ---------------- */

export function SavingsOverviewCard() {
  const { data } = useMonitoringData();
  const { site, savings } = data;

  return (
    <div className="monitoring-card cq-card savings-card-root relative flex h-full min-h-0 min-w-0 overflow-hidden">
      <LeftMapPanel site={site} />
      <MiddlePanel savings={savings} />
      <CumulativePanel savings={savings} />
    </div>
  );
}
