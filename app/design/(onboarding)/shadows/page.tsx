"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_SHADOWS,
  SHADOW_ROLES,
  SHADOW_STORAGE_ID,
  applyShadows,
  mergeShadows,
  safeJsonParse,
  type ShadowConfig,
  type ShadowRole,
} from "@/app/components/designTokens";

const ROLE_META: Record<ShadowRole, { label: string; description: string }> = {
  surface: { label: "Surface", description: "Cards and panels" },
  float: { label: "Float", description: "Popovers and dropdowns" },
  modal: { label: "Modal", description: "Dialogs" },
  focus: { label: "Focus", description: "Focus halo" },
  inset: { label: "Inset", description: "Inset highlight" },
};

const getInitialShadows = (): ShadowConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_SHADOWS;
  }
  const saved = window.localStorage.getItem(SHADOW_STORAGE_ID);
  if (!saved) {
    return DEFAULT_SHADOWS;
  }
  const parsed = safeJsonParse<Partial<ShadowConfig>>(saved);
  return parsed ? mergeShadows(parsed) : DEFAULT_SHADOWS;
};

export default function ShadowsStep() {
  const [draft, setDraft] = useState<ShadowConfig>(getInitialShadows);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyShadows(document.documentElement, draft);
  }, [draft]);

  const save = () => {
    window.localStorage.setItem(SHADOW_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  const updateRole = (
    role: ShadowRole,
    mode: "light" | "dark",
    value: string,
  ) => {
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [mode]: value,
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Shadows</h2>
        <p className="mt-2 text-sm text-text-two">
          Define elevation using box-shadow tokens for light and dark themes.
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center justify-center rounded-full border border-[color:var(--border-default)] px-4 py-2 text-sm font-semibold text-text-one hover:bg-app-bg"
          onClick={() => {
            setSaved(false);
            setDraft(DEFAULT_SHADOWS);
          }}
        >
          Reset shadows to defaults
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {SHADOW_ROLES.map((role) => (
          <div
            key={role}
            className="rounded-xl border border-[color:var(--border-muted)] p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">{ROLE_META[role].label}</p>
                <p className="text-xs text-text-two">{ROLE_META[role].description}</p>
              </div>
              <button
                type="button"
                className="text-xs font-semibold text-ui-two hover:underline"
                onClick={() => {
                  setSaved(false);
                  setDraft((prev) => ({
                    ...prev,
                    [role]: DEFAULT_SHADOWS[role],
                  }));
                }}
              >
                Reset
              </button>
            </div>

            <div className="mt-4 grid gap-3">
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                  Light
                </span>
                <textarea
                  className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                  rows={2}
                  value={draft[role].light}
                  onChange={(event) => updateRole(role, "light", event.target.value)}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                  Dark
                </span>
                <textarea
                  className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                  rows={2}
                  value={draft[role].dark}
                  onChange={(event) => updateRole(role, "dark", event.target.value)}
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
            Save this configuration for Shadows
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/design/spacing"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            ← Back
          </Link>
          <Link
            href="/design/borders"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Next →
          </Link>
        </div>
      </div>
    </div>
  );
}
