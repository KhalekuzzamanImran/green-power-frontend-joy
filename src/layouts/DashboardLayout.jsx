import { useAuth } from "../features/auth/context/AuthContext";
import { MonitoringUiProvider } from "../features/monitoring/context/MonitoringUiContext";
import { TopNav } from "../features/monitoring/components/layout/TopNav";
import { SideNav } from "../features/monitoring/components/layout/SideNav";
import { Footer } from "../features/monitoring/components/layout/Footer";

export function DashboardLayout({ children }) {
  const { logout } = useAuth();

  return (
    <MonitoringUiProvider>
      <div className="monitoring-root">
        <TopNav />
        <section className="monitoring-content relative min-h-0 min-w-0 overflow-hidden">
          <SideNav onLogout={logout} />
          {children}
        </section>
        <Footer />
      </div>
    </MonitoringUiProvider>
  );
}
