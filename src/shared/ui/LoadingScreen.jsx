export function LoadingScreen({ message = "Preparing your dashboard..." }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.95),rgba(237,242,249,0.78)),linear-gradient(135deg,#f7f9fc,#eaf1f8)]">
      <div className="grid justify-items-center gap-4 rounded-3xl bg-white/85 px-10 py-8 shadow-[0_28px_80px_rgba(17,28,45,0.14)] backdrop-blur-sm">
        <div className="loading-spinner h-9 w-9 rounded-full border-3 border-gp-emerald-500/15 border-t-gp-emerald-700" />
        <p className="m-0 text-sm text-slate-600">{message}</p>
      </div>
    </div>
  );
}
