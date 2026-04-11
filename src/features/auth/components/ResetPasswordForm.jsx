import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { apiRequest } from "../../../shared/lib/api";
import { BrandMark } from "../../../shared/ui/BrandMark";

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const { uid = "", token = "" } = useParams();
  const [isChecking, setIsChecking] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formState, setFormState] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    let cancelled = false;

    async function validateToken() {
      try {
        await apiRequest("/api/v1/auth/reset-password/validate/", {
          method: "POST",
          body: JSON.stringify({ uid, token }),
        });
        if (!cancelled) {
          setIsTokenValid(true);
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            error.message || "Password reset link is invalid or expired.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsChecking(false);
        }
      }
    }

    validateToken();

    return () => {
      cancelled = true;
    };
  }, [token, uid]);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await apiRequest("/api/v1/auth/reset-password/confirm/", {
        method: "POST",
        body: JSON.stringify({
          uid,
          token,
          new_password: formState.newPassword,
          confirm_password: formState.confirmPassword,
        }),
      });
      navigate("/", {
        replace: true,
        state: {
          message: "Password reset completed. You can now sign in with your new password.",
        },
      });
    } catch (error) {
      setErrorMessage(error.message || "Unable to reset your password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full max-w-[25.9rem] rounded-[18px] border border-white/70 bg-white/96 px-6 py-6 shadow-[0_22px_70px_rgba(17,28,45,0.1)] backdrop-blur-sm sm:px-7 sm:py-7">
      <BrandMark />

      <header className="mb-6 text-left">
        <h2 className="m-0 text-[2rem] leading-none font-semibold tracking-[-0.04em] text-slate-900">
          Reset password
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Choose a new password for your Green Power EMS account.
        </p>
      </header>

      {isChecking ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Verifying your reset link...
        </div>
      ) : null}

      {!isChecking && !isTokenValid ? (
        <>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMessage || "Password reset link is invalid or expired."}
          </div>
          <p className="mt-6 text-center text-[12px] text-slate-500">
            Need a new link?{" "}
            <Link className="font-semibold text-gp-emerald-700" to="/forgot-password">
              Request another reset email
            </Link>
          </p>
        </>
      ) : null}

      {!isChecking && isTokenValid ? (
        <>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2">
              <span className="text-[13px] font-semibold text-slate-700">
                New password
              </span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formState.newPassword}
                  onChange={(event) =>
                    setFormState((current) => ({
                      ...current,
                      newPassword: event.target.value,
                    }))
                  }
                  placeholder="Enter your new password"
                  autoComplete="new-password"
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

            <label className="grid gap-2">
              <span className="text-[13px] font-semibold text-slate-700">
                Confirm password
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={formState.confirmPassword}
                onChange={(event) =>
                  setFormState((current) => ({
                    ...current,
                    confirmPassword: event.target.value,
                  }))
                }
                placeholder="Confirm your new password"
                autoComplete="new-password"
                required
                className="h-11 rounded-[10px] border border-slate-300 bg-white px-4 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-gp-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-gp-emerald-500/10"
              />
            </label>

            {errorMessage ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {errorMessage}
              </div>
            ) : null}

            <button
              className="mt-1 flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#078b39] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#067532] hover:shadow-[0_12px_26px_rgba(6,118,55,0.24)] disabled:cursor-wait disabled:opacity-75"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Resetting..." : "Reset password"}
            </button>
          </form>

          <p className="mt-6 text-center text-[12px] text-slate-500">
            Back to{" "}
            <Link className="font-semibold text-gp-emerald-700" to="/">
              Sign in
            </Link>
          </p>
        </>
      ) : null}
    </section>
  );
}
