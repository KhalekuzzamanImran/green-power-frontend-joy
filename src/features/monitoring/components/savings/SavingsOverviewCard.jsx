import { Calendar, MapPin, TrendingUp } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

const SITE_MAP_SRC = "/assets/monitoring/site/site-map.png";
const DG_ICON_SRC = "/assets/monitoring/savings/dg-generator.svg";
const GRID_ICON_SRC = "/assets/monitoring/savings/grid-tower.svg";

function formatBdt(value) {
  return value.toLocaleString("en-IN");
}

function InfoChip({ Icon, gradient, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-[15px] bg-white px-[7px] py-[7px] shadow-[0_0_20px_rgba(0,0,0,0.3)]">
      <div
        className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[10px] text-white"
        style={{ backgroundImage: gradient }}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span className="text-[11px] text-gp-slate-500">{label}</span>
        <span className="truncate text-[13px] font-semibold text-gp-slate-800">
          {value}
        </span>
      </div>
    </div>
  );
}

function SavingsRow({ iconSrc, gradient, label, amount, valueClass }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[8px] text-white"
        style={{ backgroundImage: gradient }}
      >
        <img src={iconSrc} alt="" aria-hidden className="h-5 w-5 brightness-0 invert" />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span className="text-[11px] font-bold uppercase tracking-[0.03em] text-gp-slate-700">
          {label}
        </span>
        <span className={`text-fluid-lg font-extrabold leading-tight tabular-nums ${valueClass}`}>
          &#2547; {formatBdt(amount)}
        </span>
      </div>
    </div>
  );
}

export function SavingsOverviewCard() {
  const { data } = useMonitoringData();
  const { site, savings } = data;

  return (
    <div className="monitoring-card flex h-full min-h-0 min-w-0 overflow-hidden">
      {/* Left: Map with project + COD */}
      <div
        className="relative w-[38%] shrink-0 border-l-[6px] border-[#4f39f6]"
      >
        <img
          src={SITE_MAP_SRC}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full rounded-r-[22px] object-cover"
          style={{ borderRadius: "0 22px 22px 0", margin: "10px" }}
        />
        <div className="absolute inset-0 bg-black/20" style={{ borderRadius: "0 22px 22px 0", margin: "10px" }} />
        <div className="relative flex h-full flex-col justify-between gap-2 p-3">
          <InfoChip
            Icon={MapPin}
            gradient="linear-gradient(135deg, #002e6c 0%, #005ad2 100%)"
            label="Project Location"
            value={site.name}
          />
          <InfoChip
            Icon={Calendar}
            gradient="linear-gradient(135deg, #002e6c 0%, #005ad2 100%)"
            label="COD"
            value={site.cod}
          />
        </div>
      </div>

      {/* Middle: DG + Grid savings stacked */}
      <div className="flex w-[30%] shrink-0 flex-col justify-center gap-4 border-l border-gp-slate-200 px-4">
        <SavingsRow
          iconSrc={DG_ICON_SRC}
          gradient="linear-gradient(140deg, #ba1a1a 3%, #fe6a6a 96%)"
          label="DG Eqv. Savings"
          amount={savings.dg}
          valueClass="text-gp-red-600"
        />
        <SavingsRow
          iconSrc={GRID_ICON_SRC}
          gradient="linear-gradient(315deg, #3d79ff 0%, #001f79 100%)"
          label="Grid Eqv. Savings"
          amount={savings.gridEquivalent}
          valueClass="text-gp-blue-700"
        />
      </div>

      {/* Right: Cumulative highlight */}
      <div
        className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-r-[10px] px-5 py-4"
        style={{ backgroundImage: "linear-gradient(180deg, #d8fff0 0%, #ffffff 100%)" }}
      >
        <div
          className="grid h-[40px] w-[40px] place-items-center rounded-[8px] text-white"
          style={{ backgroundImage: "linear-gradient(140deg, #006a44 3%, #00d085 96%)" }}
        >
          <TrendingUp className="h-5 w-5" aria-hidden />
        </div>
        <span className="text-[11px] font-bold uppercase tracking-[0.04em] text-gp-emerald-700">
          Cumulative Savings
        </span>
        <span className="text-fluid-3xl font-extrabold leading-none text-[#008e35] tabular-nums">
          &#2547; {formatBdt(savings.cumulative)}
        </span>
      </div>
    </div>
  );
}
