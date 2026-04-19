import {
  AlertCircle,
  BatteryCharging,
  ChevronLeft,
  FileText,
  HelpCircle,
  Sun,
} from "lucide-react";

import { useMonitoringUi } from "../../context/MonitoringUiContext";
import { useMonitoringData } from "../../hooks/useMonitoringData";

const ICON_SRC = {
  "grid-tied-home": "/assets/monitoring/sidenav/grid-tied-home.svg",
  grid: "/assets/monitoring/sidenav/grid-tower.svg",
  dg: "/assets/monitoring/sidenav/dg-truck.svg",
  apartment: "/assets/monitoring/sidenav/apartment.svg",
  logout: "/assets/monitoring/sidenav/logout.svg",
};

function NavIcon({ icon, className = "h-5 w-5" }) {
  const src = ICON_SRC[icon];
  if (src) {
    return <img src={src} alt="" className={className} aria-hidden />;
  }
  if (icon === "solar") return <Sun className={className} aria-hidden />;
  if (icon === "bess") return <BatteryCharging className={className} aria-hidden />;
  if (icon === "alerts") return <AlertCircle className={className} aria-hidden />;
  if (icon === "support") return <HelpCircle className={className} aria-hidden />;
  if (icon === "documentation") return <FileText className={className} aria-hidden />;
  return null;
}

function NavItem({ item, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.key)}
      className={
        isActive
          ? "flex h-[43px] w-full items-center gap-4 border-r-4 border-[#0dc506] bg-[#f7f9fb] pl-4 pr-5 text-left"
          : "flex h-[43px] w-full items-center gap-4 pl-8 pr-4 text-left transition hover:bg-white/5"
      }
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
        <NavIcon
          icon={item.icon}
          className={isActive ? "h-5 w-5 [&_path]:fill-gp-emerald-800" : "h-5 w-5 text-[#cecece]"}
        />
      </span>
      <span
        className={
          isActive
            ? "flex-1 text-fluid-sm font-semibold uppercase tracking-[0.04em] text-gp-emerald-800"
            : "flex-1 text-fluid-sm font-semibold uppercase tracking-[0.04em] text-[#cecece]"
        }
      >
        {item.label}
      </span>
      {item.expandable ? (
        <ChevronLeft className="h-[18px] w-[18px] text-[#cecece]" aria-hidden />
      ) : null}
      {item.badge ? (
        <span className="rounded-[3px] bg-gp-red-500 px-2 py-[2px] text-[10px] font-bold leading-[15px] text-white">
          {item.badge}
        </span>
      ) : null}
    </button>
  );
}

export function SideNav({ onLogout }) {
  const { isSideNavOpen, closeSideNav } = useMonitoringUi();
  const { data } = useMonitoringData();
  const { sideNav } = data;

  const handleSelect = (key) => {
    if (key === "grid-tied-home") {
      closeSideNav();
      return;
    }
    // TODO: drill-down routes are out-of-scope for this iteration
    closeSideNav();
  };

  return (
    <>
      <div
        onClick={closeSideNav}
        aria-hidden
        className={
          isSideNavOpen
            ? "pointer-events-auto fixed inset-0 z-30 bg-black/30 opacity-100 transition-opacity duration-200"
            : "pointer-events-none fixed inset-0 z-30 bg-black/30 opacity-0 transition-opacity duration-200"
        }
        style={{ top: "65px", bottom: "49px" }}
      />
      <aside
        aria-hidden={!isSideNavOpen}
        className={
          isSideNavOpen
            ? "fixed left-0 z-40 flex w-[204px] flex-col bg-gp-emerald-800 text-white shadow-[4px_0_16px_rgba(0,0,0,0.2)] transition-transform duration-250"
            : "fixed left-0 z-40 flex w-[204px] -translate-x-full flex-col bg-gp-emerald-800 text-white shadow-[4px_0_16px_rgba(0,0,0,0.2)] transition-transform duration-250"
        }
        style={{ top: "65px", bottom: "49px" }}
      >
        <div className="px-4 pb-3 pt-6 text-[13px] font-bold uppercase tracking-[0.04em] text-[#cecece]">
          Main Menu
        </div>

        <nav className="flex flex-col gap-[10px] py-1" aria-label="Main menu">
          {sideNav.items.map((item) => (
            <NavItem
              key={item.key}
              item={item}
              isActive={sideNav.activeKey === item.key}
              onSelect={handleSelect}
            />
          ))}
        </nav>

        <div className="my-4 h-px w-full bg-gp-emerald-900" />

        <nav className="flex flex-col gap-[10px]" aria-label="Secondary menu">
          {sideNav.secondary.map((item) => (
            <NavItem
              key={item.key}
              item={item}
              isActive={false}
              onSelect={handleSelect}
            />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-5 pb-4">
          <div className="h-px w-full bg-gp-emerald-900" />
          <button
            type="button"
            onClick={onLogout}
            className="flex h-10 w-full items-center justify-center gap-[6px] rounded-[10px] px-4 transition hover:bg-white/5"
          >
            <img
              src={ICON_SRC.logout}
              alt=""
              className="h-5 w-5"
              aria-hidden
            />
            <span className="text-fluid-sm font-semibold text-white">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
