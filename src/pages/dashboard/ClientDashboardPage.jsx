import { DashboardSummaryCards } from "../../features/dashboard/components/DashboardSummaryCards";
import { useAuth } from "../../features/auth/context/AuthContext";

export function ClientDashboardPage() {
  const { portalContext } = useAuth();
  const primaryMapping = portalContext.primary_mapping;
  const client = primaryMapping.client;
  const dashboardLabel = primaryMapping.dashboard_type_label;

  return (
    <section className="mx-auto w-[min(1180px,calc(100%-1rem))] px-0 py-4 sm:w-[min(1180px,calc(100%-2rem))]">
      <div className="flex items-start justify-between gap-4 py-1 pb-5">
        <div>
          <h1 className="m-0 text-[2rem] leading-none font-semibold tracking-[-0.04em] text-slate-900">
            {dashboardLabel} Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Real-time monitoring and analytics
          </p>
        </div>
      </div>

      <DashboardSummaryCards client={client} dashboardLabel={dashboardLabel} />

      <section className="mt-5">
        <div className="min-h-[28rem] rounded-[1.1rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(250,251,253,0.98)),radial-gradient(circle_at_top_right,rgba(12,155,72,0.05),rgba(12,155,72,0))] px-6 py-6 shadow-[0_18px_40px_rgba(17,28,45,0.05)]">
          <h2 className="m-0 text-xl font-semibold text-slate-900">
            Workspace Ready
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
            This client shell is connected to your authenticated dashboard mapping
            and prepared for module-specific widgets.
          </p>
        </div>
      </section>
    </section>
  );
}
