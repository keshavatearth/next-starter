"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_SPACING,
  SPACING_ROLES,
  SPACING_STORAGE_ID,
  applySpacing,
  mergeSpacing,
  safeJsonParse,
  type SpacingConfig,
  type SpacingRole,
} from "@/app/components/designTokens";

const ROLE_META: Record<SpacingRole, { label: string; description: string; max: number }> = {
  page: { label: "Page", description: "Outer padding", max: 64 },
  panel: { label: "Panel", description: "Card/panel padding", max: 64 },
  stack: { label: "Stack", description: "Vertical rhythm", max: 40 },
  inline: { label: "Inline", description: "Inline gaps", max: 40 },
  grid: { label: "Grid", description: "Grid gaps", max: 56 },
  control: { label: "Control", description: "Buttons/inputs padding", max: 32 },
};

const getInitialSpacing = (): SpacingConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_SPACING;
  }
  const saved = window.localStorage.getItem(SPACING_STORAGE_ID);
  if (!saved) {
    return DEFAULT_SPACING;
  }
  const parsed = safeJsonParse<Partial<SpacingConfig>>(saved);
  return parsed ? mergeSpacing(parsed) : DEFAULT_SPACING;
};

export default function SpacingStep() {
  const [draft, setDraft] = useState<SpacingConfig>(getInitialSpacing);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applySpacing(document.documentElement, draft);
  }, [draft]);

  const save = () => {
    window.localStorage.setItem(SPACING_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  const updateRole = (role: SpacingRole, value: number) => {
    const next = Number.isFinite(value) ? Math.max(0, value) : 0;
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      [role]: next,
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Spacing</h2>
        <p className="mt-2 text-sm text-text-two">
          Set spacing tokens for layout, cards, and controls.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {SPACING_ROLES.map((role) => (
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
                {draft[role]}px
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={ROLE_META[role].max}
                value={draft[role]}
                onChange={(event) => updateRole(role, Number(event.target.value))}
                className="w-full"
              />
              <input
                type="number"
                min={0}
                max={200}
                value={draft[role]}
                onChange={(event) => updateRole(role, Number(event.target.value))}
                className="w-24 rounded-lg border border-[color:var(--border-input)] bg-transparent px-2 py-1 text-sm outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
              />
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
            Save this configuration for Spacing
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/design/radius"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            ← Back
          </Link>
          <Link
            href="/design/shadows"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Next →
          </Link>
        </div>
      </div>
    </div>
  );
}
