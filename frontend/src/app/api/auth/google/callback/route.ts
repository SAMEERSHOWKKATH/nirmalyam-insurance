import { NextResponse } from "next/server";

export const runtime = "nodejs";

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/**
 * Google Identity Services (redirect / form_post) lands here with `credential`.
 * We exchange it with Django, then return a tiny page that stores JWTs and redirects.
 */
export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const credential = String(form.get("credential") || "");
    if (!credential) {
      return NextResponse.redirect(`${SITE}/login?google_error=missing_credential`, 303);
    }

    const res = await fetch(`${API}/accounts/google/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential }),
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const msg =
        (Array.isArray(data.credential) && data.credential[0]) ||
        (Array.isArray(data.non_field_errors) && data.non_field_errors[0]) ||
        data.detail ||
        "Google sign-in failed";
      return NextResponse.redirect(
        `${SITE}/login?google_error=${encodeURIComponent(String(msg))}`,
        303
      );
    }

    const payload = JSON.stringify({
      access: data.access,
      refresh: data.refresh,
      user: data.user,
    }).replace(/</g, "\\u003c");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Signing you in…</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body style="font-family: system-ui, sans-serif; display:grid; place-items:center; min-height:100vh; margin:0; background:#0B3C6D; color:#fff;">
  <p>Signing you in to Nirmalyam Insurance…</p>
  <script>
    try {
      var payload = ${payload};
      localStorage.setItem("nirmalyam_access", payload.access);
      localStorage.setItem("nirmalyam_refresh", payload.refresh);
      localStorage.setItem("nirmalyam_user", JSON.stringify(payload.user));
      window.location.replace("/dashboard");
    } catch (e) {
      window.location.replace("/login?google_error=" + encodeURIComponent(e.message || "storage_failed"));
    }
  </script>
</body>
</html>`;

    return new NextResponse(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch (err) {
    const raw = err instanceof Error ? err.message : "callback_failed";
    const message =
      raw === "fetch failed" || raw.includes("ECONNREFUSED")
        ? "Backend API is not running. Start Django: python manage.py runserver"
        : raw;
    return NextResponse.redirect(
      `${SITE}/login?google_error=${encodeURIComponent(message)}`,
      303
    );
  }
}

export async function GET() {
  return NextResponse.redirect(`${SITE}/login`, 302);
}
