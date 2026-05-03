import { useMemo, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  AlertCircle,
  BatteryCharging,
  Building2,
  ChevronDown,
  ChevronLeft,
  FileText,
  HelpCircle,
  LayoutGrid,
  LogOut,
  RadioTower,
  Sun,
  Truck,
} from "lucide-react";

import { useMonitoringUi } from "../../context/MonitoringUiContext";
import { useMonitoringData } from "../../hooks/useMonitoringData";

const ICON_BY_KEY = {
  "grid-tied-home": LayoutGrid,
  solar: Sun,
  bess: BatteryCharging,
  grid: RadioTower,
  dg: Truck,
  residence: Building2,
  alerts: AlertCircle,
  support: HelpCircle,
  documentation: FileText,
};

const SIDEBAR_WIDTH = 219;

function ItemIcon({ iconKey, size = 20, className = "" }) {
  const Icon = ICON_BY_KEY[iconKey];
  if (!Icon) return null;
  return (
    <Icon
      className={className}
      style={{ width: size, height: size }}
      aria-hidden
    />
  );
}

function PrimaryActiveRow({ item, onToggle, isOpen }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex h-[43px] w-full items-center gap-4 border-r-4 border-[#0dc506] bg-gp-slate-50 pl-4 pr-5 text-left"
    >
      <ItemIcon iconKey={item.icon} size={21} className="text-gp-emerald-800" />
      <span className="flex flex-1 items-center justify-between">
        <span className="text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-gp-emerald-800 uppercase">
          {item.label}
        </span>
        {item.expandable ? (
          isOpen ? (
            <ChevronDown className="h-[18px] w-[18px] text-gp-emerald-800" aria-hidden />
          ) : (
            <ChevronLeft className="h-[18px] w-[18px] text-gp-emerald-800" aria-hidden />
          )
        ) : null}
      </span>
    </button>
  );
}

function PrimaryInactiveRow({ item, onToggle, isOpen }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={item.expandable ? isOpen : undefined}
      className="relative flex h-11 w-full items-center gap-4 px-4 py-2 text-left transition hover:bg-white/5"
    >
      <ItemIcon iconKey={item.icon} size={20} className="text-[#cecece]" />
      <span className="flex flex-1 items-center">
        <span className="text-[13px] font-semibold leading-[16px] tracking-[0.6px] text-[#cecece] uppercase">
          {item.label}
        </span>
      </span>
      {item.expandable ? (
        isOpen ? (
          <ChevronDown className="h-[18px] w-[18px] text-[#cecece]" aria-hidden />
        ) : (
          <ChevronLeft className="h-[18px] w-[18px] text-[#cecece]" aria-hidden />
        )
      ) : null}
      {item.badge ? (
        <span className="rounded-[3px] bg-gp-red-500 px-2 py-[2px] text-[10px] font-bold leading-[15px] text-white">
          {item.badge}
        </span>
      ) : null}
    </button>
  );
}

function ChildRow({ item, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.key)}
      className={
        isActive
          ? "flex h-[43px] w-full items-center gap-4 border-r-4 border-[#0dc506] bg-gp-slate-50 pl-8 pr-4 text-left"
          : "flex h-[43px] w-full items-center gap-4 pl-8 pr-4 py-3 text-left transition hover:bg-white/5"
      }
    >
      <ItemIcon
        iconKey={item.icon}
        size={20}
        className={isActive ? "text-gp-emerald-800" : "text-[#cecece]"}
      />
      <span
        className={
          isActive
            ? "flex-1 text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-gp-emerald-800 uppercase"
            : "flex-1 text-[13px] font-semibold leading-[16.5px] tracking-[0.55px] text-[#cecece] uppercase"
        }
      >
        {item.label}
      </span>
    </button>
  );
}

function SubmenuPanel({ isOpen, children }) {
  return (
    <div
      aria-hidden={!isOpen}
      className="grid transition-[grid-template-rows] duration-200 ease-out"
      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="flex flex-col gap-[10px] pt-[10px]">{children}</div>
      </div>
    </div>
  );
}

function PrimaryItem({ item, activeKey, expandedSet, onToggle, onSelect }) {
  const isExpanded = expandedSet.has(item.key);
  const isActive = activeKey === item.key;
  const hasChildren = Boolean(item.children?.length);

  const Row = isActive ? PrimaryActiveRow : PrimaryInactiveRow;

  return (
    <div className="w-full">
      <Row item={item} isOpen={isExpanded} onToggle={() => onToggle(item)} />
      {hasChildren ? (
        <SubmenuPanel isOpen={isExpanded}>
          {item.children.map((child) => (
            <ChildRow
              key={child.key}
              item={child}
              isActive={activeKey === child.key}
              onSelect={onSelect}
            />
          ))}
        </SubmenuPanel>
      ) : null}
    </div>
  );
}

export function SideNav({ onLogout }) {
  const { isSideNavOpen, closeSideNav } = useMonitoringUi();
  const { data } = useMonitoringData();
  const { sideNav } = data;
  const navigate = useNavigate();
  const location = useLocation();

  const activeKey = useMemo(() => {
    const path = location.pathname;
    if (path === "/dashboard/bess") return "bess";
    if (path === "/dashboard/grid") return "grid";
    if (path === "/dashboard/dg") return "dg";
    if (path === "/dashboard/solar") return "solar";
    if (path === "/dashboard/alerts") return "alerts";
    if (path === "/dashboard/support") return "support";
    if (path === "/dashboard/residence/apartment") return "apartment";
    if (path === "/dashboard/residence") return "residence";
    if (path === "/dashboard/inverter") return "inverter";
    if (path === "/dashboard") return "grid-tied-home";
    return sideNav.activeKey; // fallback
  }, [location.pathname, sideNav.activeKey]);

  const [expandedSet, setExpandedSet] = useState(
    () => new Set(sideNav.items.filter((i) => i.defaultOpen).map((i) => i.key)),
  );

  // Auto-expand "Grid Tied Home" if we are on a child route like /dashboard/bess
  useEffect(() => {
    if (activeKey === "bess" || activeKey === "solar" || activeKey === "grid" || activeKey === "dg") {
      setExpandedSet((prev) => {
        const next = new Set(prev);
        next.add("grid-tied-home");
        return next;
      });
    }
    if (activeKey === "apartment") {
      setExpandedSet((prev) => {
        const next = new Set(prev);
        next.add("residence");
        return next;
      });
    }
  }, [activeKey]);

  const handleToggle = (item) => {
    if (!item.expandable) {
      if (item.key === "grid-tied-home") navigate("/dashboard");
      else if (item.key === "alerts") navigate("/dashboard/alerts");
      else if (item.key === "support") navigate("/dashboard/support");
      else if (item.key === "residence") navigate("/dashboard/residence");
      else if (item.key === "inverter") navigate("/dashboard/inverter");
      closeSideNav();
      return;
    }
    // Expandable parent: also navigate when the parent has its own page
    if (item.key === "residence") {
      navigate("/dashboard/residence");
      closeSideNav();
    } else if (item.key === "grid-tied-home") {
      navigate("/dashboard");
      closeSideNav();
    }

    setExpandedSet((prev) => {
      const next = new Set(prev);
      if (next.has(item.key)) next.delete(item.key);
      else next.add(item.key);
      return next;
    });
  };

  const handleSelect = (key) => {
    if (key === "bess") navigate("/dashboard/bess");
    else if (key === "solar") navigate("/dashboard/solar");
    else if (key === "grid") navigate("/dashboard/grid");
    else if (key === "dg") navigate("/dashboard/dg");
    else if (key === "alerts") navigate("/dashboard/alerts");
    else if (key === "apartment") navigate("/dashboard/residence/apartment");
    closeSideNav();
  };

  const asideClass = useMemo(
    () =>
      isSideNavOpen
        ? "absolute bottom-0 left-0 top-0 z-40 flex flex-col bg-gp-emerald-800 text-white shadow-[4px_0_16px_rgba(0,0,0,0.2)] transition-transform duration-200 translate-x-0"
        : "absolute bottom-0 left-0 top-0 z-40 flex flex-col bg-gp-emerald-800 text-white shadow-[4px_0_16px_rgba(0,0,0,0.2)] transition-transform duration-200 -translate-x-full",
    [isSideNavOpen],
  );

  return (
    <>
      <div
        onClick={closeSideNav}
        aria-hidden
        className={
          isSideNavOpen
            ? "pointer-events-auto absolute inset-0 z-30 bg-black/30 opacity-100 transition-opacity duration-200"
            : "pointer-events-none absolute inset-0 z-30 bg-black/30 opacity-0 transition-opacity duration-200"
        }
      />
      <aside
        aria-hidden={!isSideNavOpen}
        className={asideClass}
        style={{ width: `${SIDEBAR_WIDTH}px` }}
      >
        <div className="px-4 pt-7 pb-2 text-[13px] font-bold leading-[16.5px] tracking-[0.55px] text-[#cecece] uppercase">
          Main Menu
        </div>

        <nav
          className="flex flex-col gap-[10px] overflow-y-auto"
          aria-label="Main menu"
        >
          {sideNav.items.map((item) => (
            <PrimaryItem
              key={item.key}
              item={item}
              activeKey={activeKey}
              expandedSet={expandedSet}
              onToggle={handleToggle}
              onSelect={handleSelect}
            />
          ))}

          <div className="my-[10px] h-px w-full bg-gp-emerald-900" />

          {sideNav.secondary.map((item) => (
            <PrimaryItem
              key={item.key}
              item={item}
              activeKey={activeKey}
              expandedSet={expandedSet}
              onToggle={handleToggle}
              onSelect={handleSelect}
            />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-5 pb-4">
          <div className="h-px w-full bg-gp-emerald-900" />
          <button
            type="button"
            onClick={onLogout}
            className="mx-4 flex h-10 items-center justify-center gap-2 rounded-[10px] transition hover:bg-white/5"
          >
            <LogOut className="h-5 w-5 text-white" aria-hidden />
            <span className="text-[14px] font-semibold text-white">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
