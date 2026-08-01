"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GoogleSignInButton } from "@/components/auth/google-button";
import { loginWithPassword } from "@/lib/auth";
import { SITE } from "@/lib/constants";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const googleError = searchParams.get("google_error");
    if (googleError) setError(googleError);
  }, [searchParams]);

  const goDashboard = () => router.push("/dashboard");

  return (
    <section className="hero-mesh flex min-h-[100svh] items-center justify-center px-4 py-24">
      <div className="glass w-full max-w-md rounded-3xl p-8 text-foreground">
        <div className="mb-6 text-center">
          <p className="font-display text-2xl font-bold text-primary dark:text-white">
            Welcome back
          </p>
          <p className="mt-1 text-sm text-muted">Sign in to your {SITE.name} account</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}

        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            setLoading(true);
            try {
              await loginWithPassword(email, password);
              goDashboard();
            } catch (err) {
              setError(err instanceof Error ? err.message : "Sign-in failed");
            } finally {
              setLoading(false);
            }
          }}
        >
          <input
            required
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Username or email"
            autoComplete="username"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
          />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
          />
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-border" />
          OR
          <span className="h-px flex-1 bg-border" />
        </div>

        <GoogleSignInButton onSuccess={goDashboard} onError={setError} />

        <p className="mt-4 text-center text-sm text-muted">
          New here?{" "}
          <Link href="/register" className="font-semibold text-primary dark:text-accent">
            Create account
          </Link>
        </p>
        <p className="mt-2 text-center text-xs text-muted">
          Admin?{" "}
          <Link href="/admin" className="underline">
            Open admin dashboard
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="hero-mesh min-h-[100svh]" />}>
      <LoginForm />
    </Suspense>
  );
}
