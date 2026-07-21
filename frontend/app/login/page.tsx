"use client";

import { useState, FormEvent } from "react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Enter your email and password to continue.");
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "Couldn't sign you in. Check your credentials and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left: manifest signature panel */}
      <div className="hidden lg:flex flex-col justify-between bg-manifest-ink text-white p-12 relative overflow-hidden">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-route-primary flex items-center justify-center font-display font-bold text-sm">
            M
          </div>
          <span className="font-display font-medium tracking-tight">Manifest</span>
        </div>

        <div className="max-w-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-route-transit mb-4">
            Waybill No. 00417-A
          </p>
          <h1 className="font-display text-3xl leading-tight mb-6">
            Every shipment,<br />end to end.
          </h1>
          <div className="space-y-3">
            {[
              { from: "Origin Hub", to: "Regional Depot", status: "delivered" as const },
              { from: "Regional Depot", to: "Local Facility", status: "in_transit" as const },
              { from: "Local Facility", to: "Doorstep", status: "pending" as const },
            ].map((leg, i) => (
              <div key={i} className="flex items-center gap-3 font-mono text-xs text-white/70">
                <span
                  className={
                    "route-line " +
                    (leg.status === "delivered"
                      ? "text-route-delivered"
                      : leg.status === "in_transit"
                      ? "text-route-transit"
                      : "text-white/30")
                  }
                >
                  <span className="node" />
                  <span className="path" />
                  <span className="node" />
                </span>
                <span className="whitespace-nowrap">{leg.from} → {leg.to}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="font-mono text-xs text-white/40">
          Internal operations tool — Assignment build
        </p>
      </div>

      {/* Right: sign in form */}
      <div className="flex items-center justify-center p-8 bg-surface">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="h-8 w-8 rounded-md bg-route-primary flex items-center justify-center font-display font-bold text-sm text-white">
              M
            </div>
            <span className="font-display font-medium tracking-tight">Manifest</span>
          </div>

          <h2 className="font-display text-2xl text-slate-900 mb-1">Sign in</h2>
          <p className="text-sm text-slate-600 mb-8">
            Use your operations account to view shipments and executive activity.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-900 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-route-primary focus:ring-1 focus:ring-route-primary outline-none transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-900 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-route-primary focus:ring-1 focus:ring-route-primary outline-none transition"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-route-delayed bg-red-50 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-route-primary text-white text-sm font-medium py-2.5 hover:bg-[#173F6E] disabled:opacity-60 transition"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
