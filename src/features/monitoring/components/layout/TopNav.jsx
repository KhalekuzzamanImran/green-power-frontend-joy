import { useMonitoringUi } from "../../context/MonitoringUiContext";
import { AlertsTicker } from "./AlertsTicker";
import { TimeDisplay } from "./TimeDisplay";
import { UserMenu } from "./UserMenu";
import { WeatherWidget } from "./WeatherWidget";

const LOGO_SRC = "/assets/monitoring/topnav/logo.png";
const MENU_GRIP_SRC = "/assets/monitoring/topnav/menu-grip.svg";

export function TopNav() {
  const { toggleSideNav, isSideNavOpen } = useMonitoringUi();

  return (
    <header className="monitoring-topnav relative flex h-[65px] items-center gap-4 px-6">
      <div className="flex h-full shrink-0 items-center">
        <div className="flex h-[51px] w-[195px] items-center justify-center overflow-hidden rounded bg-white p-[3px]">
          <img
            src={LOGO_SRC}
            alt="Green Power"
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={toggleSideNav}
        aria-expanded={isSideNavOpen}
        aria-label="Toggle main menu"
        className="flex h-9 shrink-0 items-center gap-2 rounded-md bg-gp-emerald-800 px-4 text-white transition hover:bg-gp-emerald-700"
      >
        <img src={MENU_GRIP_SRC} alt="" aria-hidden className="h-4 w-4" />
        <span className="text-fluid-sm font-medium whitespace-nowrap">Grid Tied Home</span>
      </button>

      <div className="h-8 shrink-0 w-px bg-gp-slate-600" aria-hidden />

      <AlertsTicker />

      <div className="ml-auto flex shrink-0 items-center gap-4">
        <WeatherWidget />
        <div className="h-8 w-px bg-gp-slate-600" aria-hidden />
        <TimeDisplay />
        <div className="h-8 w-px bg-gp-slate-600" aria-hidden />
        <UserMenu />
      </div>
    </header>
  );
}
