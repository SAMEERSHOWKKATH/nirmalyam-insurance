"use client";

import { useEffect, useRef, useState } from "react";
import { loginWithGoogle } from "@/lib/auth";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: Record<string, unknown>) => void;
          renderButton: (el: HTMLElement, config: Record<string, unknown>) => void;
          prompt: (momentListener?: (notification: { isNotDisplayed: () => boolean; isSkippedMoment: () => boolean; getNotDisplayedReason: () => string }) => void) => void;
          cancel: () => void;
        };
      };
    };
  }
}

type GoogleButtonProps = {
  onSuccess?: () => void;
  onError?: (message: string) => void;
};

export function GoogleSignInButton({ onSuccess, onError }: GoogleButtonProps) {
  const btnRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loginUri, setLoginUri] = useState("/api/auth/google/callback");
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  useEffect(() => {
    setLoginUri(`${window.location.origin}/api/auth/google/callback`);
  }, []);

  useEffect(() => {
    if (!clientId) return;

    const existing = document.getElementById("google-gsi");
    if (existing) {
      setReady(true);
      return;
    }

    const script = document.createElement("script");
    script.id = "google-gsi";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => setReady(true);
    script.onerror = () => onError?.("Could not load Google Sign-In.");
    document.body.appendChild(script);
  }, [clientId, onError]);

  useEffect(() => {
    if (!ready || !clientId || !btnRef.current || !window.google) return;

    // Redirect mode avoids browser popup blockers (common on localhost).
    window.google.accounts.id.initialize({
      client_id: clientId,
      ux_mode: "redirect",
      login_uri: loginUri,
      auto_select: false,
      cancel_on_tap_outside: true,
      callback: async (response: { credential?: string }) => {
        if (!response.credential) {
          onError?.("Google did not return a credential.");
          return;
        }
        setBusy(true);
        try {
          await loginWithGoogle(response.credential);
          onSuccess?.();
        } catch (err) {
          onError?.(err instanceof Error ? err.message : "Google sign-in failed");
        } finally {
          setBusy(false);
        }
      },
    });

    btnRef.current.innerHTML = "";
    window.google.accounts.id.renderButton(btnRef.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      width: 320,
      logo_alignment: "left",
      click_listener: () => setBusy(true),
    });
  }, [ready, clientId, loginUri, onSuccess, onError]);

  if (!clientId) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface px-4 py-3 text-center text-xs text-muted">
        Google Sign-In needs <code className="font-mono">NEXT_PUBLIC_GOOGLE_CLIENT_ID</code> in{" "}
        <code className="font-mono">frontend/.env.local</code>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div ref={btnRef} className="flex min-h-[44px] justify-center overflow-hidden" />
      {busy && (
        <p className="text-center text-xs text-muted">Redirecting to Google…</p>
      )}
      <p className="text-center text-[11px] text-muted">
        Uses secure redirect (no popup). Add this redirect URI in Google Cloud:
        <br />
        <code className="font-mono break-all">{loginUri}</code>
      </p>
    </div>
  );
}
