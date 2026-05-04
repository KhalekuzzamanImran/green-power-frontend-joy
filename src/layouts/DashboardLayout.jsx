import { MonitoringUiProvider } from "../features/monitoring/context/MonitoringUiContext";
import { DevicesProvider } from "../features/devices/context/DevicesContext";
import { TopNav } from "../features/monitoring/components/layout/TopNav";
import { SideNav } from "../features/monitoring/components/layout/SideNav";
import { Footer } from "../features/monitoring/components/layout/Footer";
import { useLogoutMutation } from "../features/auth/hooks/useLogoutMutation";

export function DashboardLayout({ children }) {
  const logoutMutation = useLogoutMutation();

  return (
    <MonitoringUiProvider>
      <DevicesProvider>
        <div className="monitoring-root">
          <TopNav />
          <section className="monitoring-content relative min-h-0 min-w-0 overflow-hidden">
            <SideNav onLogout={() => logoutMutation.mutate()} />
            {children}
          </section>
          <Footer />
        </div>
      </DevicesProvider>
    </MonitoringUiProvider>
  );
}
