"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BORDER_COLOR_ROLES,
  BORDER_ROLES,
  BORDER_STORAGE_ID,
  DEFAULT_BORDERS,
  applyBorders,
  mergeBorders,
  safeJsonParse,
  type BorderColorRole,
  type BorderConfig,
  type BorderRole,
} from "@/app/components/designTokens";

type ColorMode = "light" | "dark";

const ROLE_META: Record<BorderRole, { label: string; description: string }> = {
  default: { label: "Default", description: "Standard outlines" },
  muted: { label: "Muted", description: "Subtle dividers" },
  strong: { label: "Strong", description: "Emphasis borders" },
  focus: { label: "Focus", description: "Focus border (uses UI two color)" },
  input: { label: "Input", description: "Form controls" },
};

const normalizeHex = (value: string) => {
  const trimmed = value.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};

const getInitialBorders = (): BorderConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_BORDERS;
  }
  const saved = window.localStorage.getItem(BORDER_STORAGE_ID);
  if (!saved) {
    return DEFAULT_BORDERS;
  }
  const parsed = safeJsonParse<Partial<BorderConfig>>(saved);
  return parsed ? mergeBorders(parsed) : DEFAULT_BORDERS;
};

export default function BordersStep() {
  const [draft, setDraft] = useState<BorderConfig>(getInitialBorders);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyBorders(document.documentElement, draft);
  }, [draft]);

  const save = () => {
    window.localStorage.setItem(BORDER_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  const updateWidth = (role: BorderRole, value: number) => {
    const next = Number.isFinite(value) ? Math.max(0, value) : 0;
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      widths: {
        ...prev.widths,
        [role]: next,
      },
    }));
  };

  const updateColor = (
    role: BorderColorRole,
    mode: ColorMode,
    value: string,
  ) => {
    const next = normalizeHex(value);
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        [role]: {
          ...prev.colors[role],
          [mode]: next,
        },
      },
    }));
  };

  const colorRoles = useMemo(() => new Set(BORDER_COLOR_ROLES), []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Borders</h2>
        <p className="mt-2 text-sm text-text-two">
          Define border widths and theme-aware border colors.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {BORDER_ROLES.map((role) => (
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
                {draft.widths[role]}px
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={6}
                value={draft.widths[role]}
                onChange={(event) => updateWidth(role, Number(event.target.value))}
                className="w-full"
              />
              <input
                type="number"
                min={0}
                max={20}
                value={draft.widths[role]}
                onChange={(event) => updateWidth(role, Number(event.target.value))}
                className="w-20 rounded-lg border border-[color:var(--border-input)] bg-transparent px-2 py-1 text-sm outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
              />
            </div>

            {colorRoles.has(role as BorderColorRole) ? (
              <div className="mt-4 grid gap-3">
                <BorderColorRow
                  label="Light"
                  value={draft.colors[role as BorderColorRole].light}
                  onChange={(value) =>
                    updateColor(role as BorderColorRole, "light", value)
                  }
                />
                <BorderColorRow
                  label="Dark"
                  value={draft.colors[role as BorderColorRole].dark}
                  onChange={(value) =>
                    updateColor(role as BorderColorRole, "dark", value)
                  }
                />
              </div>
            ) : (
              <p className="mt-4 text-xs text-text-two">
                Focus color follows <span className="font-semibold">UI two</span>.
              </p>
            )}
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
            Save this configuration for Borders
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/design/shadows"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            ← Back
          </Link>
          <Link
            href="/design/motion"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Next →
          </Link>
        </div>
      </div>
    </div>
  );
}

function BorderColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-two">
          {label}
        </p>
        <span className="text-xs font-mono text-text-two">{value}</span>
      </div>
      <div className="flex items-center gap-3">
        <input
          className="h-10 w-14 cursor-pointer rounded-lg border border-[color:var(--border-muted)] bg-transparent"
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={`${label} border color`}
        />
        <div
          className="h-10 w-full rounded-lg border border-[color:var(--border-muted)]"
          style={{ backgroundColor: value }}
        />
      </div>
    </div>
  );
}
