import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const MonitoringUiContext = createContext(null);

export function MonitoringUiProvider({ children }) {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [tempUnit, setTempUnit] = useState("F");

  const openSideNav = useCallback(() => setIsSideNavOpen(true), []);
  const closeSideNav = useCallback(() => setIsSideNavOpen(false), []);
  const toggleSideNav = useCallback(() => setIsSideNavOpen((v) => !v), []);
  const toggleTempUnit = useCallback(
    () => setTempUnit((v) => (v === "F" ? "C" : "F")),
    [],
  );

  useEffect(() => {
    if (!isSideNavOpen) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setIsSideNavOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSideNavOpen]);

  const value = useMemo(
    () => ({
      isSideNavOpen,
      openSideNav,
      closeSideNav,
      toggleSideNav,
      tempUnit,
      toggleTempUnit,
    }),
    [closeSideNav, isSideNavOpen, openSideNav, tempUnit, toggleSideNav, toggleTempUnit],
  );

  return (
    <MonitoringUiContext.Provider value={value}>
      {children}
    </MonitoringUiContext.Provider>
  );
}

export function useMonitoringUi() {
  const ctx = useContext(MonitoringUiContext);
  if (!ctx) {
    throw new Error("useMonitoringUi must be used inside MonitoringUiProvider.");
  }
  return ctx;
}
