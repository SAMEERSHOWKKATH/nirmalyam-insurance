"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { API_BASE } from "@/lib/claims";
import { ADMIN_TOKEN_KEY, ADMIN_USER_KEY } from "@/lib/claims-admin";

export default function ClaimsAdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE.replace(/\/api$/, "")}/api/auth/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Invalid credentials");

      const meRes = await fetch(`${API_BASE}/accounts/me/`, {
        headers: { Authorization: `Bearer ${data.access}` },
      });
      const me = await meRes.json().catch(() => ({}));
      if (!meRes.ok) throw new Error("Could not load admin profile");
      if (!(me.is_staff || me.role === "admin" || me.role === "staff" || me.role === "advisor")) {
        throw new Error("This account is not an admin");
      }

      localStorage.setItem(ADMIN_TOKEN_KEY, data.access);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(me));
      router.push("/claims-admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="hero-mesh flex min-h-[100svh] items-center justify-center px-4 py-16">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-3xl border border-white/20 bg-white p-8 shadow-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
          Claims Admin
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold text-primary">Sign in</h1>
        <p className="mt-1 text-sm text-muted">
          Manage claim assistance requests for Nirmalyam Insurance.
        </p>
        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        <div className="mt-6 space-y-3">
          <input
            className="w-full rounded-xl border border-border px-4 py-3 text-sm"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username or email"
            autoComplete="username"
            required
          />
          <input
            className="w-full rounded-xl border border-border px-4 py-3 text-sm"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            required
          />
          <button
            disabled={loading}
            className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          <Link href="/" className="underline">
            Back to website
          </Link>
        </p>
      </form>
    </main>
  );
}
