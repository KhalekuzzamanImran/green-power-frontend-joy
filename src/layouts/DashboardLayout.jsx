import { DashboardHeader } from "../features/dashboard/components/DashboardHeader";
import { useAuth } from "../features/auth/context/AuthContext";

export function DashboardLayout({ children }) {
  const { portalContext, user, logout } = useAuth();
  const primaryMapping = portalContext?.primary_mapping;

  return (
    <main className="grid min-h-screen grid-rows-[auto_1fr_auto] bg-slate-50">
      <DashboardHeader
        user={user}
        dashboardLabel={primaryMapping?.dashboard_type_label || "Dashboard"}
        headerSources={portalContext?.header_sources || []}
        onLogout={logout}
      />
      {children}
      <footer className="flex min-h-11 flex-col items-center justify-center gap-2 bg-gp-slate-950 px-4 py-3 text-xs text-white/55 sm:flex-row sm:justify-between">
        <span>&copy; 2026 Green Power License Dashboard - Energy Management System</span>
        <span>v1.0.0</span>
      </footer>
    </main>
  );
}
