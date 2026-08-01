"use client";

import { useEffect, useState } from "react";

type Preset = "classic" | "soft" | "fresh";

const PRESETS: Record<
  Preset,
  {
    label: string;
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
  }
> = {
  classic: {
    label: "Classic Blue",
    primary: "#0b3c6d",
    primaryDark: "#072a4d",
    secondary: "#16a34a",
    accent: "#f59e0b",
  },
  soft: {
    label: "Soft Trust",
    primary: "#1d4ed8",
    primaryDark: "#1e3a8a",
    secondary: "#059669",
    accent: "#f59e0b",
  },
  fresh: {
    label: "Fresh Green",
    primary: "#0f766e",
    primaryDark: "#115e59",
    secondary: "#16a34a",
    accent: "#eab308",
  },
};

const STORAGE_KEY = "nirmalyam_color_preset";

export function applyColorPreset(preset: Preset) {
  const p = PRESETS[preset];
  const root = document.documentElement;
  root.style.setProperty("--brand-primary", p.primary);
  root.style.setProperty("--brand-primary-dark", p.primaryDark);
  root.style.setProperty("--brand-secondary", p.secondary);
  root.style.setProperty("--brand-accent", p.accent);
  localStorage.setItem(STORAGE_KEY, preset);
}

export function ColorPresetToggle() {
  const [preset, setPreset] = useState<Preset>("classic");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = (localStorage.getItem(STORAGE_KEY) as Preset | null) || "classic";
    if (PRESETS[saved]) {
      setPreset(saved);
      applyColorPreset(saved);
    }
  }, []);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Change color theme"
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-inherit hover:bg-black/5 dark:hover:bg-white/10"
        title="Color theme"
      >
        Theme
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-44 rounded-2xl border border-border bg-background p-2 shadow-xl">
          {(Object.keys(PRESETS) as Preset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setPreset(key);
                applyColorPreset(key);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm ${
                preset === key ? "bg-primary/10 font-semibold text-primary" : "hover:bg-surface"
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ background: PRESETS[key].primary }}
              />
              {PRESETS[key].label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
