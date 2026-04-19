import { useEffect, useState } from "react";

const CLOCK_SRC = "/assets/monitoring/topnav/time-clock.svg";

function formatHMS(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function TimeDisplay() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex shrink-0 items-center gap-3">
      <img src={CLOCK_SRC} alt="" className="h-4 w-4" aria-hidden />
      <div className="flex flex-col gap-1">
        <span className="text-[12px] leading-[15px] text-[#cfcfcf]">Time</span>
        <span
          className="text-[14px] font-bold leading-[15px] text-white tabular-nums"
          aria-live="off"
        >
          {formatHMS(now)}
        </span>
      </div>
    </div>
  );
}
