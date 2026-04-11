const featureItems = [
  {
    title: "24/7 Monitoring",
    description: "Track your infrastructure in real-time",
  },
  {
    title: "Instant Alerts",
    description: "Get notified of critical events immediately",
  },
  {
    title: "Secure Access",
    description: "Enterprise-grade security and encryption",
  },
];

export function LoginFeatureList() {
  return (
    <div className="grid gap-5">
      {featureItems.map((item) => (
        <article key={item.title} className="grid grid-cols-[auto_1fr] gap-4">
          <span className="mt-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-b from-gp-emerald-500 to-gp-emerald-700">
            <span className="h-[0.3rem] w-[0.5rem] -translate-y-px rotate-[-45deg] border-b-2 border-l-2 border-white" />
          </span>

          <div>
            <h2 className="m-0 text-base font-semibold tracking-[-0.02em] text-slate-900">
              {item.title}
            </h2>
            <p className="m-0 text-sm text-slate-500">{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
