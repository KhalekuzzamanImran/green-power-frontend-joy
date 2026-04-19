import { CloudSun } from "lucide-react";

import { useMonitoringUi } from "../../context/MonitoringUiContext";
import { useMonitoringData } from "../../hooks/useMonitoringData";

function fToC(f) {
  return Math.round((f - 32) * (5 / 9));
}

export function WeatherWidget() {
  const { data } = useMonitoringData();
  const { tempUnit, toggleTempUnit } = useMonitoringUi();
  const w = data.weather;
  const temp = tempUnit === "F" ? w.tempF : fToC(w.tempF);

  return (
    <button
      type="button"
      onClick={toggleTempUnit}
      aria-label={`Switch to \u00b0${tempUnit === "F" ? "C" : "F"}`}
      className="flex shrink-0 items-center gap-3 text-left transition hover:opacity-90"
    >
      <CloudSun className="h-10 w-10 text-[#f5c518]" aria-hidden />
      <div className="flex flex-col gap-1">
        <span className="text-[12px] font-bold leading-[15px] text-white whitespace-nowrap">
          {temp}&deg;{tempUnit} ({w.humidityPct}%)
        </span>
        <span className="text-[10px] leading-[15px] text-[#d0d0d0] whitespace-nowrap">
          Wind: {w.windMs.toFixed(2)} m/s ({w.windDirDeg}&deg;)
        </span>
        <span className="text-[10px] leading-[15px] text-[#d0d0d0] whitespace-nowrap">
          {w.city}
        </span>
      </div>
    </button>
  );
}
