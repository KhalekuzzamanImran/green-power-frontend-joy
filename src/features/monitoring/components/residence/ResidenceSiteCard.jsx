import { MapPin, Calendar, TrendingUp } from "lucide-react";
import { useMonitoringData } from "../../hooks/useMonitoringData";

const GRADIENTS = {
  green: "linear-gradient(140deg, #006a44 3%, #00d085 96%)",
};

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
        className="savings-floating-icon grid shrink-0 place-items-center rounded-lg text-white bg-[#104b90]"
        style={{
          width: isSm ? "clamp(22px, 14cqh, 34px)" : "clamp(32px, 24cqh, 52px)",
          height: isSm ? "clamp(22px, 14cqh, 34px)" : "clamp(32px, 24cqh, 52px)",
        }}
      >
        <Icon className="h-[55%] w-[55%]" aria-hidden />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className="savings-floating-label font-display text-[#6a7282] whitespace-pre-line"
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

function formatBdt(value) {
  return value.toLocaleString("en-IN");
}

function BillingBlock({ label, value }) {
  return (
    <div
      className="flex min-w-0 flex-col items-center text-center"
      style={{ gap: "clamp(2px, 2.5cqh, 6px)" }}
    >
      <div
        className="flex shrink-0 items-center justify-center rounded-lg bg-[#00d085] text-white"
        style={{
          width: "clamp(20px, min(15cqh, 9cqw), 38px)",
          height: "clamp(20px, min(15cqh, 9cqw), 38px)",
        }}
      >
        <TrendingUp className="h-[55%] w-[55%]" aria-hidden />
      </div>
      <span
        className="font-bold uppercase tracking-wider text-[#047857]"
        style={{
          fontSize: "clamp(7px, min(8cqh, 4cqw), 12px)",
          lineHeight: 1.15,
        }}
      >
        {label}
      </span>
      <span
        className="font-display font-extrabold tabular-nums text-[#008e35] truncate w-full"
        style={{
          fontSize: "clamp(14px, min(20cqh, 11cqw), 32px)",
          lineHeight: 1.1,
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function ResidenceSiteCard({ dataset }) {
  const { data } = useMonitoringData();
  const ds = dataset ?? data.residence;
  const { site, billing } = ds;

  return (
    <div className="monitoring-card flex h-full min-h-0 min-w-0 overflow-hidden bg-white">
      {/* Left Map Panel */}
      <div className="relative flex-1 shrink-0 overflow-hidden border-l-[7px] border-[#4f39f6]">
        <div
          className="absolute overflow-hidden"
          style={{
            inset: "clamp(6px, 5cqh, 14px)",
            borderRadius: "clamp(10px, 9cqh, 22px)",
          }}
        >
          <img
            src={site.mapImage}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div
          className="relative flex h-full flex-col justify-between"
          style={{ padding: "clamp(10px, 8cqh, 20px)" }}
        >
          <FloatingInfo Icon={MapPin} label={site.name} value="" sizing="lg" />
          <FloatingInfo Icon={Calendar} label="COD" value={site.cod} sizing="sm" />
        </div>
      </div>

      {/* Right Billing Panel */}
      <div
        className="cq-card flex w-[40%] min-h-0 min-w-0 flex-col justify-center overflow-hidden border-l border-[#e4ffee] bg-[#e6fff2]"
        style={{
          padding: "clamp(6px, min(8cqh, 5cqw), 18px) clamp(6px, min(7cqw, 9cqh), 16px)",
          gap: "clamp(6px, 5cqh, 18px)",
        }}
      >
        {/* Monthly Bill */}
        <BillingBlock
          label="Estd Bess Monthly Bill"
          value={`৳ ${formatBdt(billing.monthlyBill)}`}
        />

        {/* Divider */}
        <div className="h-px w-full bg-[#00d085] opacity-20" />

        {/* Solar Savings */}
        <BillingBlock
          label="Solar Savings"
          value={`৳ ${formatBdt(billing.solarSavings)}`}
        />
      </div>
    </div>
  );
}
