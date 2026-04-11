import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { ADMIN_BASE_URL } from "../../../shared/lib/config";
import { BrandMark } from "../../../shared/ui/BrandMark";
import { useAuth } from "../context/AuthContext";

export function LoginForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formState, setFormState] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const infoMessage = location.state?.message || "";

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const result = await login({
        email: formState.email,
        password: formState.password,
      });

      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrorMessage(error.message || "Unable to sign in right now.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full max-w-[25.9rem] rounded-[18px] border border-white/70 bg-white/96 px-6 py-6 shadow-[0_22px_70px_rgba(17,28,45,0.1)] backdrop-blur-sm sm:px-7 sm:py-7">
      <BrandMark />

      <header className="mb-6 text-left">
        <h2 className="m-0 text-[2rem] leading-none font-semibold tracking-[-0.04em] text-slate-900">
          Welcome back
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Please enter your credentials to continue
        </p>
      </header>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2">
          <span className="text-[13px] font-semibold text-slate-700">
            Email address
          </span>
          <input
            type="email"
            value={formState.email}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            placeholder="name@example.com"
            autoComplete="email"
            required
            className="h-11 rounded-[10px] border border-slate-300 bg-white px-4 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-gp-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-gp-emerald-500/10"
          />
        </label>

        <label className="grid gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-semibold text-slate-700">Password</span>
            <Link
              className="text-[11px] font-medium text-rose-500"
              to="/forgot-password"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={formState.password}
              onChange={(event) =>
                setFormState((current) => ({
                  ...current,
                  password: event.target.value,
                }))
              }
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="h-11 w-full rounded-[10px] border border-slate-300 bg-white px-4 pr-12 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-gp-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-gp-emerald-500/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-slate-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </label>

        <label className="inline-flex items-center gap-2 text-[12px] text-slate-500">
          <input
            type="checkbox"
            checked={formState.remember}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                remember: event.target.checked,
              }))
            }
            className="h-4 w-4 rounded border-slate-300 text-gp-emerald-600 focus:ring-gp-emerald-500/20"
          />
          <span>Remember me for 30 days</span>
        </label>

        {infoMessage ? (
          <div className="grid gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-gp-emerald-700">
            <p className="m-0">{infoMessage}</p>
          </div>
        ) : null}

        {errorMessage ? (
          <div className="grid gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <p className="m-0">{errorMessage}</p>
            <a className="font-semibold text-gp-emerald-700" href={ADMIN_BASE_URL}>
              Go to admin panel
            </a>
          </div>
        ) : null}

        <button
          className="mt-1 flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#078b39] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#067532] hover:shadow-[0_12px_26px_rgba(6,118,55,0.24)] disabled:cursor-wait disabled:opacity-75"
          type="submit"
          disabled={isSubmitting}
        >
          <span>{isSubmitting ? "Signing in..." : "Sign in"}</span>
          {!isSubmitting ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          ) : null}
        </button>
      </form>

      <p className="mt-6 text-center text-[12px] text-slate-500">
        Don&apos;t have an account?{" "}
        <span className="font-semibold text-gp-emerald-700">Sign up</span>
      </p>
    </section>
  );
}
