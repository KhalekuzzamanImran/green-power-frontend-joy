import { useState } from "react";
import { Link } from "react-router-dom";

import { BrandMark } from "../../../shared/ui/BrandMark";
import { apiRequest } from "../../../shared/lib/api";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const response = await apiRequest("/api/v1/auth/forgot-password/", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setSuccessMessage(response.detail);
    } catch (error) {
      setErrorMessage(error.message || "Unable to process your request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full max-w-[25.9rem] rounded-[18px] border border-white/70 bg-white/96 px-6 py-6 shadow-[0_22px_70px_rgba(17,28,45,0.1)] backdrop-blur-sm sm:px-7 sm:py-7">
      <BrandMark />

      <header className="mb-6 text-left">
        <h2 className="m-0 text-[2rem] leading-none font-semibold tracking-[-0.04em] text-slate-900">
          Forgot password
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Enter your email address and we&apos;ll send you a reset link.
        </p>
      </header>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2">
          <span className="text-[13px] font-semibold text-slate-700">
            Email address
          </span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            autoComplete="email"
            required
            className="h-11 rounded-[10px] border border-slate-300 bg-white px-4 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-gp-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-gp-emerald-500/10"
          />
        </label>

        {successMessage ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-gp-emerald-700">
            {successMessage}
          </div>
        ) : null}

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
          {isSubmitting ? "Sending..." : "Send reset link"}
        </button>
      </form>

      <p className="mt-6 text-center text-[12px] text-slate-500">
        Remember your password?{" "}
        <Link className="font-semibold text-gp-emerald-700" to="/">
          Back to sign in
        </Link>
      </p>
    </section>
  );
}
