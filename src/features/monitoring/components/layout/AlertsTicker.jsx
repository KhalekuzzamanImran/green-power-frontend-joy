import { useMonitoringData } from "../../hooks/useMonitoringData";

const ALERT_TRIANGLE_SRC = "/assets/monitoring/topnav/alert-triangle.svg";
const INFO_CIRCLE_SRC = "/assets/monitoring/topnav/info-circle.svg";

function AlertRow({ iconSrc, title, detail }) {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <img src={iconSrc} alt="" className="h-4 w-4" aria-hidden />
      <div className="flex flex-col gap-1">
        <span className="text-[12px] font-bold leading-[15px] text-white whitespace-nowrap">
          {title}
        </span>
        <span className="text-[10px] leading-[15px] text-[#d0d0d0] whitespace-nowrap">
          {detail}
        </span>
      </div>
    </div>
  );
}

export function AlertsTicker() {
  const { data } = useMonitoringData();
  const criticalCount = data.alerts.critical.length;
  const activeBadge = criticalCount ? `${criticalCount} ACTIVE` : null;

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
      <div className="flex shrink-0 items-center gap-2">
        <span
          className="font-bold uppercase tracking-[0.6px] text-gp-red-500 whitespace-nowrap"
          style={{ fontSize: "18px", lineHeight: "16px" }}
        >
          CRITICAL Alerts
        </span>
        {activeBadge ? (
          <span
            className="rounded-[3px] px-2 py-[2px] text-[10px] font-bold leading-[15px] text-white whitespace-nowrap"
            style={{
              animation: "alertBadgeBlink 1s ease-in-out infinite",
            }}
          >
            {activeBadge}
          </span>
        ) : null}
        <style>{`
          @keyframes alertBadgeBlink {
            0%, 100% { background-color: var(--color-gp-red-500, #ef4444); }
            50% { background-color: #991b1b; }
          }
        `}</style>
      </div>

      {data.alerts.critical.map((a) => (
        <AlertRow key={a.id} iconSrc={ALERT_TRIANGLE_SRC} title={a.title} detail={a.detail} />
      ))}
      {data.alerts.info.map((a) => (
        <AlertRow key={a.id} iconSrc={INFO_CIRCLE_SRC} title={a.title} detail={a.detail} />
      ))}
    </div>
  );
}
