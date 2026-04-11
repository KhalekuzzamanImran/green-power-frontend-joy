function getInitials(user) {
  const source = user?.full_name || user?.email || "GP";
  return source
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function DashboardHeader({
  user,
  dashboardLabel,
  headerSources,
  onLogout,
}) {
  return (
    <header className="flex min-h-16 flex-col gap-3 border-t-[3px] border-[#1a7aff] bg-gp-slate-950 px-4 py-3 text-white lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center gap-2 pr-4 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-b from-[#0aca61] to-[#049342] text-sm font-extrabold">
            G
          </span>
          <span>GPL EMS</span>
        </div>

        <nav className="flex items-center gap-3" aria-label="Dashboard sections">
          <button
            type="button"
            className="h-8 rounded-lg border border-gp-emerald-600 bg-gp-emerald-600 px-4 text-sm font-bold text-white"
          >
            {dashboardLabel}
          </button>
        </nav>

        {headerSources.length ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[0.72rem] uppercase tracking-[0.12em] text-white/35">
              Sources
            </span>
            {headerSources.map((source) => (
              <span key={source} className="text-sm text-white/85">
                {source}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 lg:justify-end">
        <div className="rounded-full bg-gp-emerald-100 px-4 py-2 text-xs font-bold text-gp-emerald-700 sm:text-sm">
          Green Power Licensed
        </div>

        <button
          className="inline-flex items-center gap-3 bg-transparent text-white"
          type="button"
          onClick={onLogout}
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-b from-[#388dff] to-[#2465e6] text-xs font-extrabold">
            {getInitials(user)}
          </span>
          <span className="text-sm font-semibold">
            {user?.first_name || "Client"}
          </span>
        </button>
      </div>
    </header>
  );
}
