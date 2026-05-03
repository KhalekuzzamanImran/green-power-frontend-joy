import { useLocation } from "react-router";
import { useMonitoringUi } from "../../context/MonitoringUiContext";
import { AlertsTicker } from "./AlertsTicker";
import { TimeDisplay } from "./TimeDisplay";
import { UserMenu } from "./UserMenu";
import { WeatherWidget } from "./WeatherWidget";

const LOGO_SRC = "/assets/monitoring/topnav/logo.png";
const MENU_GRIP_SRC = "/assets/monitoring/topnav/menu-grip.svg";
const MENU_CLOSE_SRC = "/assets/monitoring/topnav/menu-close.svg";

function Divider() {
  return <span className="topnav-divider h-8 w-px shrink-0 bg-gp-slate-600" aria-hidden />;
}

export function TopNav() {
  const { toggleSideNav, isSideNavOpen } = useMonitoringUi();
  const location = useLocation();

  let label = "Grid Tied Home";
  if (location.pathname === "/dashboard/bess") label = "BESS Source";
  if (location.pathname === "/dashboard/grid") label = "Grid Source";
  if (location.pathname === "/dashboard/dg") label = "DG Source";
  if (location.pathname === "/dashboard/solar") label = "Solar Source";
  if (location.pathname === "/dashboard/alerts") label = "All Alert";
  if (location.pathname === "/dashboard/support") label = "Support";
  if (location.pathname === "/dashboard/residence") label = "Residence";
  if (location.pathname === "/dashboard/inverter") label = "All Inverter";
  if (location.pathname === "/dashboard/inverter/detail") label = "Inverter Detail";
  if (location.pathname === "/dashboard/residence/apartment") label = "Apartment";

  return (
    <header className="monitoring-topnav relative flex h-[65px] items-center gap-[clamp(8px,1vw,14px)] px-[clamp(12px,1.2vw,24px)]">
      <div className="topnav-logo flex h-[51px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white p-[3px]" style={{ width: "clamp(140px, 14vw, 195px)" }}>
        <img
          src={LOGO_SRC}
          alt="Green Power"
          className="h-full w-full"
        />
      </div>

      <button
        type="button"
        onClick={toggleSideNav}
        aria-expanded={isSideNavOpen}
        aria-label={isSideNavOpen ? "Close main menu" : "Open main menu"}
        className={
          isSideNavOpen
            ? "flex h-9 shrink-0 items-center gap-2 rounded-[6px] bg-[#08b577] px-3 text-white transition hover:brightness-110"
            : "flex h-9 shrink-0 items-center gap-2 rounded-[6px] bg-gp-emerald-800 px-3 text-white transition hover:bg-gp-emerald-700"
        }
      >
        <img
          src={isSideNavOpen ? MENU_CLOSE_SRC : MENU_GRIP_SRC}
          alt=""
          aria-hidden
          className="h-4 w-4"
        />
        <span className="topnav-btn-label text-[14px] font-medium leading-[20px] whitespace-nowrap">
          {label}
        </span>
      </button>

      <div className="topnav-extras flex flex-1 items-center gap-[clamp(8px,1vw,14px)]">
        <Divider />
        <AlertsTicker />
        <Divider />
        <TimeDisplay />
        <Divider />
        <WeatherWidget />
      </div>

      <UserMenu />
    </header>
  );
}
