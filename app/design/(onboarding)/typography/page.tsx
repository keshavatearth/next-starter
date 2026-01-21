"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_TYPOGRAPHY,
  TYPOGRAPHY_STORAGE_ID,
  TYPOGRAPHY_ROLES,
  applyTypography,
  mergeTypography,
  safeJsonParse,
  type MonoFontOption,
  type SansFontOption,
  type TypographyConfig,
  type TypographyRole,
} from "@/app/components/designTokens";

const ROLE_META: Record<TypographyRole, { label: string; description: string }> = {
  display: { label: "Display", description: "Hero headlines" },
  title: { label: "Title", description: "Section and card titles" },
  subtitle: { label: "Subtitle", description: "Supporting headings" },
  body: { label: "Body", description: "Default paragraphs" },
  label: { label: "Label", description: "Buttons and UI labels" },
  caption: { label: "Caption", description: "Metadata and helper text" },
  code: { label: "Code", description: "Monospace blocks" },
};

const SANS_OPTIONS: Array<{ value: SansFontOption; label: string }> = [
  { value: "geist", label: "Geist (default)" },
  { value: "system", label: "System" },
];

const MONO_OPTIONS: Array<{ value: MonoFontOption; label: string }> = [
  { value: "geist-mono", label: "Geist Mono (default)" },
  { value: "system-mono", label: "System mono" },
];

const WEIGHT_OPTIONS = [400, 450, 500, 550, 600, 650, 700];

const getInitialTypography = (): TypographyConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_TYPOGRAPHY;
  }
  const saved = window.localStorage.getItem(TYPOGRAPHY_STORAGE_ID);
  if (!saved) {
    return DEFAULT_TYPOGRAPHY;
  }
  const parsed = safeJsonParse<Partial<TypographyConfig>>(saved);
  return parsed ? mergeTypography(parsed) : DEFAULT_TYPOGRAPHY;
};

export default function TypographyStep() {
  const [draft, setDraft] = useState<TypographyConfig>(getInitialTypography);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyTypography(document.documentElement, draft);
  }, [draft]);

  const save = () => {
    window.localStorage.setItem(TYPOGRAPHY_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  const updateRole = (role: TypographyRole, next: Partial<TypographyConfig["roles"][TypographyRole]>) => {
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      roles: {
        ...prev.roles,
        [role]: {
          ...prev.roles[role],
          ...next,
        },
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Typography</h2>
        <p className="mt-2 text-sm text-text-two">
          Choose the base fonts and a small type scale for the UI.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-[color:var(--border-muted)] p-4">
          <p className="text-sm font-semibold">Font families</p>
          <div className="mt-3 grid gap-3">
            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                Sans
              </span>
              <select
                className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                value={draft.fontSans}
                onChange={(event) => {
                  setSaved(false);
                  setDraft((prev) => ({
                    ...prev,
                    fontSans: event.target.value as SansFontOption,
                  }));
                }}
              >
                {SANS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                Mono
              </span>
              <select
                className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                value={draft.fontMono}
                onChange={(event) => {
                  setSaved(false);
                  setDraft((prev) => ({
                    ...prev,
                    fontMono: event.target.value as MonoFontOption,
                  }));
                }}
              >
                {MONO_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {TYPOGRAPHY_ROLES.map((role) => (
            <div
              key={role}
              className="rounded-xl border border-[color:var(--border-muted)] p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{ROLE_META[role].label}</p>
                  <p className="text-xs text-text-two">
                    {ROLE_META[role].description}
                  </p>
                </div>
                <span className="text-xs font-mono text-text-two">
                  {draft.roles[role].size}px / {draft.roles[role].lineHeight} · {draft.roles[role].weight}
                </span>
              </div>

              <div className="mt-4 grid gap-3">
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                    Size (px)
                  </span>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={10}
                      max={72}
                      value={draft.roles[role].size}
                      onChange={(event) =>
                        updateRole(role, { size: Number(event.target.value) })
                      }
                      className="w-full"
                    />
                    <input
                      type="number"
                      min={8}
                      max={96}
                      value={draft.roles[role].size}
                      onChange={(event) =>
                        updateRole(role, { size: Number(event.target.value) })
                      }
                      className="w-20 rounded-lg border border-[color:var(--border-input)] bg-transparent px-2 py-1 text-sm outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                    Line height
                  </span>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={2}
                      step={0.05}
                      value={draft.roles[role].lineHeight}
                      onChange={(event) =>
                        updateRole(role, {
                          lineHeight: Number(event.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <input
                      type="number"
                      min={0.9}
                      max={2.5}
                      step={0.05}
                      value={draft.roles[role].lineHeight}
                      onChange={(event) =>
                        updateRole(role, {
                          lineHeight: Number(event.target.value),
                        })
                      }
                      className="w-20 rounded-lg border border-[color:var(--border-input)] bg-transparent px-2 py-1 text-sm outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
                    Weight
                  </span>
                  <select
                    className="w-full rounded-xl border border-[color:var(--border-input)] bg-transparent px-3 py-2 text-sm text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    value={draft.roles[role].weight}
                    onChange={(event) =>
                      updateRole(role, { weight: Number(event.target.value) })
                    }
                  >
                    {WEIGHT_OPTIONS.map((weight) => (
                      <option key={weight} value={weight}>
                        {weight}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-ui-two px-5 py-2 text-sm font-semibold text-app-bg"
            onClick={save}
          >
            Save this configuration for Typography
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/design/colors"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            ← Back
          </Link>
          <Link
            href="/design/radius"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Next →
          </Link>
        </div>
      </div>
    </div>
  );
}
