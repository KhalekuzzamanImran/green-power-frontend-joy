export function DashboardSummaryCards({ client, dashboardLabel }) {
  const cards = [
    {
      label: "Client",
      value: client.name,
      description: client.code,
    },
    {
      label: "Client Type",
      value: client.client_type_label,
      description: "Access is filtered by backend mapping rules.",
    },
    {
      label: "Dashboard Access",
      value: dashboardLabel,
      description: "Only your assigned dashboard is available in this portal.",
    },
  ];

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.label}
          className="min-h-34 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_18px_40px_rgba(17,28,45,0.05)]"
        >
          <span className="mb-3.5 block text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
            {card.label}
          </span>
          <strong className="block text-lg font-semibold text-slate-900">
            {card.value}
          </strong>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {card.description}
          </p>
        </article>
      ))}
    </section>
  );
}
