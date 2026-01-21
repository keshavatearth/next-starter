"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_RADIUS,
  RADIUS_ROLES,
  RADIUS_STORAGE_ID,
  applyRadius,
  mergeRadius,
  safeJsonParse,
  type RadiusConfig,
  type RadiusRole,
} from "@/app/components/designTokens";

const ROLE_META: Record<RadiusRole, { label: string; description: string; max: number }> = {
  card: { label: "Card", description: "Surfaces and panels", max: 48 },
  button: { label: "Button", description: "Primary/secondary buttons", max: 999 },
  input: { label: "Input", description: "Inputs and dropdowns", max: 32 },
  chip: { label: "Chip", description: "Tags and badges", max: 999 },
  modal: { label: "Modal", description: "Dialogs and sheets", max: 56 },
  image: { label: "Image", description: "Media corners", max: 48 },
};

const getInitialRadius = (): RadiusConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_RADIUS;
  }
  const saved = window.localStorage.getItem(RADIUS_STORAGE_ID);
  if (!saved) {
    return DEFAULT_RADIUS;
  }
  const parsed = safeJsonParse<Partial<RadiusConfig>>(saved);
  return parsed ? mergeRadius(parsed) : DEFAULT_RADIUS;
};

export default function RadiusStep() {
  const [draft, setDraft] = useState<RadiusConfig>(getInitialRadius);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyRadius(document.documentElement, draft);
  }, [draft]);

  const save = () => {
    window.localStorage.setItem(RADIUS_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  const updateRole = (role: RadiusRole, value: number) => {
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
        <h2 className="text-xl font-semibold">Radius</h2>
        <p className="mt-2 text-sm text-text-two">
          Choose corner rounding per component role.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {RADIUS_ROLES.map((role) => (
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
                value={Math.min(draft[role], ROLE_META[role].max)}
                onChange={(event) => updateRole(role, Number(event.target.value))}
                className="w-full"
              />
              <input
                type="number"
                min={0}
                max={9999}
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
            Save this configuration for Radius
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/design/typography"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            ← Back
          </Link>
          <Link
            href="/design/spacing"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Next →
          </Link>
        </div>
      </div>
    </div>
  );
}
