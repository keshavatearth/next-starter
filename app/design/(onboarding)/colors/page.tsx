"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  COLOR_STORAGE_ID,
  DEFAULT_COLORS,
  applyColors,
  mergeColors,
  safeJsonParse,
  type ColorConfig,
  type ColorKey,
} from "@/app/components/designTokens";

type ColorMode = "light" | "dark";

const OPACITY_STEPS = [1, 0.8, 0.6, 0.4, 0.2];

const COLOR_FIELDS: Array<{
  key: ColorKey;
  label: string;
  description: string;
}> = [
  {
    key: "app-bg",
    label: "App background",
    description: "Primary page background.",
  },
  {
    key: "card-bg",
    label: "Card background",
    description: "Surfaces and panels.",
  },
  {
    key: "ui-one",
    label: "UI one",
    description: "Primary accent.",
  },
  {
    key: "ui-two",
    label: "UI two",
    description: "Secondary accent.",
  },
  {
    key: "text-one",
    label: "Text one",
    description: "Primary text.",
  },
  {
    key: "text-two",
    label: "Text two",
    description: "Secondary text.",
  },
];

const normalizeHex = (value: string) => {
  const trimmed = value.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};

const hexToRgb = (hex: string) => {
  const normalized = normalizeHex(hex).replace("#", "");
  if (normalized.length === 3) {
    const [r, g, b] = normalized.split("");
    return {
      r: parseInt(`${r}${r}`, 16),
      g: parseInt(`${g}${g}`, 16),
      b: parseInt(`${b}${b}`, 16),
    };
  }
  if (normalized.length === 6) {
    return {
      r: parseInt(normalized.slice(0, 2), 16),
      g: parseInt(normalized.slice(2, 4), 16),
      b: parseInt(normalized.slice(4, 6), 16),
    };
  }
  return null;
};

const toRgba = (hex: string, opacity: number) => {
  const rgb = hexToRgb(hex);
  if (!rgb) {
    return "transparent";
  }
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
};

const getInitialColors = (): ColorConfig => {
  if (typeof window === "undefined") {
    return DEFAULT_COLORS;
  }
  const saved = window.localStorage.getItem(COLOR_STORAGE_ID);
  if (!saved) {
    return DEFAULT_COLORS;
  }
  const parsed = safeJsonParse<Partial<ColorConfig>>(saved);
  return parsed ? mergeColors(parsed) : DEFAULT_COLORS;
};

export default function ColorsStep() {
  const [draft, setDraft] = useState<ColorConfig>(getInitialColors);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyColors(document.documentElement, draft);
  }, [draft]);

  const palettes = useMemo(() => {
    const result: Record<ColorKey, { light: string[]; dark: string[] }> =
      {} as Record<ColorKey, { light: string[]; dark: string[] }>;
    for (const field of COLOR_FIELDS) {
      const key = field.key;
      result[key] = {
        light: OPACITY_STEPS.map((opacity) => toRgba(draft[key].light, opacity)),
        dark: OPACITY_STEPS.map((opacity) => toRgba(draft[key].dark, opacity)),
      };
    }
    return result;
  }, [draft]);

  const updateColor = (key: ColorKey, mode: ColorMode, value: string) => {
    const next = normalizeHex(value);
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [mode]: next,
      },
    }));
  };

  const save = () => {
    window.localStorage.setItem(COLOR_STORAGE_ID, JSON.stringify(draft));
    setSaved(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Colors</h2>
        <p className="mt-2 text-sm text-text-two">
          Set light and dark values for your core color roles.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {COLOR_FIELDS.map((field) => (
          <div
            key={field.key}
            className="rounded-xl border border-[color:var(--border-muted)] p-4"
          >
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-sm font-semibold text-text-one">
                  {field.label}
                </p>
                <p className="text-xs text-text-two">{field.description}</p>
              </div>

              <div className="grid gap-4">
                <ColorModeRow
                  label="Light"
                  value={draft[field.key].light}
                  palette={palettes[field.key].light}
                  onChange={(value) => updateColor(field.key, "light", value)}
                />
                <ColorModeRow
                  label="Dark"
                  value={draft[field.key].dark}
                  palette={palettes[field.key].dark}
                  onChange={(value) => updateColor(field.key, "dark", value)}
                />
              </div>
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
            Save this configuration for Colors
          </button>
          {saved ? (
            <span className="text-xs text-text-two">Saved</span>
          ) : (
            <span className="text-xs text-text-two">Not saved</span>
          )}
        </div>
        <div className="flex items-center justify-end">
          <Link
            href="/design/typography"
            className="text-sm font-semibold text-ui-two hover:underline"
          >
            Next →
          </Link>
        </div>
      </div>
    </div>
  );
}

function ColorModeRow({
  label,
  value,
  palette,
  onChange,
}: {
  label: string;
  value: string;
  palette: string[];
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
          aria-label={`${label} color`}
        />
        <div className="flex items-center gap-2">
          {palette.map((shade, index) => (
            <div
              key={`${label}-${index}`}
              className="h-7 w-7 rounded-md border border-[color:var(--border-muted)]"
              style={{ backgroundColor: shade }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
