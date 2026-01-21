"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_MOTION,
  MOTION_ROLES,
  MOTION_STORAGE_ID,
  applyMotion,
  mergeMotion,
  safeJsonParse,
  type MotionConfig,
  type MotionRole,
} from "@/app/components/designTokens";

const ROLE_META: Record<MotionRole, { label: string; description: string }> = {
  in: { label: "In", description: "Enter/appear" },
  out: { label: "Out", description: "Exit/disappear" },
  hover: { label: "Hover", description: "Hover transitions" },
  press: { label: "Press", description: "Active/pressed" },
  layout: { label: "Layout", description: "Layout shifts" },
  progress: { label: "Progress", description: "Loading and indeterminate" },
};

const EASE_PRESETS = [
  { label: "Standard", value: "cubic-bezier(0.4, 0, 0.2, 1)" },
  { label: "Ease out", value: "cubic-bezier(0, 0, 0.2, 1)" },
  { label: "Ease in", value: "cubic-bezier(0.4, 0, 1, 1)" },
  { label: "Linear", value: "linear" },
  { label: "Spring-ish", value: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
];

const getInitialMotion = (): MotionConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_MOTION;
  }
  const saved = window.localStorage.getItem(MOTION_STORAGE_ID);
  if (!saved) {
    return DEFAULT_MOTION;
  }
  const parsed = safeJsonParse<Partial<MotionConfig>>(saved);
  return parsed ? mergeMotion(parsed) : DEFAULT_MOTION;
};

export default function MotionStep() {
  const [draft, setDraft] = useState<MotionConfig>(getInitialMotion);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyMotion(document.documentElement, draft);
  }, [draft]);

  const save = () => {
    window.localStorage.setItem(MOTION_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  const updateRole = (role: MotionRole, next: Partial<MotionConfig[MotionRole]>) => {
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        ...next,
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Motion</h2>
        <p className="mt-2 text-sm text-text-two">
          Define durations and easing curves for common interaction roles.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {MOTION_ROLES.map((role) => (
          <div
            key={role}
            className="rounded-xl border border-[color:var(--border-muted)] p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">{ROLE_META[role].label}</p>
                <p className="text-xs text-text-two">{ROLE_META[role].description}</p>
              </div>
              <span className="text-xs font-mono text-text-two">
                {draft[role].duration}ms
              </span>
            </div>

            <div className="mt-4 grid gap-3">
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                  Duration (ms)
                </span>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={1200}
                    value={draft[role].duration}
                    onChange={(event) =>
                      updateRole(role, { duration: Number(event.target.value) })
                    }
                    className="w-full"
                  />
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    value={draft[role].duration}
                    onChange={(event) =>
                      updateRole(role, { duration: Number(event.target.value) })
                    }
                    className="w-24 rounded-lg border border-[color:var(--border-input)] bg-transparent px-2 py-1 text-sm outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                  Easing
                </span>
                <select
                  className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                  value={
                    EASE_PRESETS.some((preset) => preset.value === draft[role].ease)
                      ? draft[role].ease
                      : "custom"
                  }
                  onChange={(event) => {
                    const value = event.target.value;
                    if (value === "custom") {
                      return;
                    }
                    updateRole(role, { ease: value });
                  }}
                >
                  {EASE_PRESETS.map((preset) => (
                    <option key={preset.label} value={preset.value}>
                      {preset.label}
                    </option>
                  ))}
                  <option value="custom">Custom…</option>
                </select>
                <input
                  className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                  value={draft[role].ease}
                  onChange={(event) => updateRole(role, { ease: event.target.value })}
                  placeholder="cubic-bezier(...)"
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-ui-two px-5 py-2 text-sm font-semibold text-app-bg"
            onClick={save}
          >
            Save this configuration for Motion
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/design/borders"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            ← Back
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Done →
          </Link>
        </div>
      </div>
    </div>
  );
}
