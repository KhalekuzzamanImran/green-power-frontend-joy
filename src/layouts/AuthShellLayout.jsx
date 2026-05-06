import { LoginFeatureList } from "../features/auth/components/LoginFeatureList";

export function AuthShellLayout({ title, description, children }) {
  return (
    <main className="min-h-screen">
      <section className="login-tech-shell relative min-h-screen overflow-hidden">
        <img
          src="/assets/login-spiral.svg"
          alt=""
          style={{ top: 0, left: -100 }}
          className="pointer-events-none absolute z-0 h-[80vh] w-[40vw] max-w-none object-contain opacity-80"
        />
        <div className="login-grid-floor z-0" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] w-[min(1180px,calc(100%-1.5rem))] items-center gap-12 py-10 lg:w-[min(1180px,calc(100%-3rem))] lg:grid-cols-[1.02fr_0.98fr] lg:gap-18">
          <div className="max-w-[34rem] pl-0 lg:pl-6">
            <h1 className="max-w-[11ch] text-[2.65rem] leading-[1.02] font-semibold tracking-[-0.055em] text-slate-900 sm:text-[4.2rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-[30rem] text-[1.02rem] leading-8 text-slate-500">
              {description}
            </p>

            <div className="mt-9 max-w-[24rem]">
              <LoginFeatureList />
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">{children}</div>
        </div>

        <footer className="relative z-10 grid min-h-16 place-items-center px-4 text-center text-[11px] text-slate-400/90">
          <span>&copy; 2026 ADN DigiNet. All Rights Reserved.</span>
        </footer>
      </section>
    </main>
  );
}
