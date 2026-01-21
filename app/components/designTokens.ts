export type Themeable<T> = {
  light: T;
  dark: T;
};

export const safeJsonParse = <T>(value: string): T | null => {
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

// Colors

export type ColorKey =
  | "app-bg"
  | "card-bg"
  | "ui-one"
  | "ui-two"
  | "text-one"
  | "text-two";

export type ColorConfig = Record<ColorKey, Themeable<string>>;

export const COLOR_STORAGE_ID = "starter-color-settings-v1";

export const COLOR_KEYS: ColorKey[] = [
  "app-bg",
  "card-bg",
  "ui-one",
  "ui-two",
  "text-one",
  "text-two",
];

export const DEFAULT_COLORS: ColorConfig = {
  "app-bg": { light: "#f8fafc", dark: "#0b1120" },
  "card-bg": { light: "#ffffff", dark: "#111827" },
  "ui-one": { light: "#2563eb", dark: "#3b82f6" },
  "ui-two": { light: "#0f766e", dark: "#14b8a6" },
  "text-one": { light: "#0f172a", dark: "#e2e8f0" },
  "text-two": { light: "#475569", dark: "#94a3b8" },
};

export const mergeColors = (input: Partial<ColorConfig>): ColorConfig => {
  const merged: ColorConfig = { ...DEFAULT_COLORS };
  for (const key of COLOR_KEYS) {
    merged[key] = {
      light: input[key]?.light ?? DEFAULT_COLORS[key].light,
      dark: input[key]?.dark ?? DEFAULT_COLORS[key].dark,
    };
  }
  return merged;
};

export const applyColors = (root: HTMLElement, colors: ColorConfig) => {
  for (const key of COLOR_KEYS) {
    root.style.setProperty(`--${key}-light`, colors[key].light);
    root.style.setProperty(`--${key}-dark`, colors[key].dark);
  }
};

// Typography

export type SansFontOption = "geist" | "system";
export type MonoFontOption = "geist-mono" | "system-mono";

export type TypographyRole =
  | "display"
  | "title"
  | "subtitle"
  | "body"
  | "label"
  | "caption"
  | "code";

export type TypographyRoleConfig = {
  size: number;
  lineHeight: number;
  weight: number;
};

export type TypographyConfig = {
  fontSans: SansFontOption;
  fontMono: MonoFontOption;
  roles: Record<TypographyRole, TypographyRoleConfig>;
};

export const TYPOGRAPHY_STORAGE_ID = "starter-typography-settings-v1";

export const TYPOGRAPHY_ROLES: TypographyRole[] = [
  "display",
  "title",
  "subtitle",
  "body",
  "label",
  "caption",
  "code",
];

export const DEFAULT_TYPOGRAPHY: TypographyConfig = {
  fontSans: "geist",
  fontMono: "geist-mono",
  roles: {
    display: { size: 40, lineHeight: 1.1, weight: 650 },
    title: { size: 28, lineHeight: 1.2, weight: 650 },
    subtitle: { size: 18, lineHeight: 1.4, weight: 550 },
    body: { size: 16, lineHeight: 1.6, weight: 450 },
    label: { size: 14, lineHeight: 1.2, weight: 600 },
    caption: { size: 12, lineHeight: 1.3, weight: 550 },
    code: { size: 13, lineHeight: 1.5, weight: 500 },
  },
};

const SANS_FONT_VALUES: Record<SansFontOption, string> = {
  geist: "var(--font-geist-sans)",
  system:
    'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
};

const MONO_FONT_VALUES: Record<MonoFontOption, string> = {
  "geist-mono": "var(--font-geist-mono)",
  "system-mono":
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
};

export const mergeTypography = (
  input: Partial<TypographyConfig>,
): TypographyConfig => {
  const roles: Record<TypographyRole, TypographyRoleConfig> = {
    ...DEFAULT_TYPOGRAPHY.roles,
  };
  for (const role of TYPOGRAPHY_ROLES) {
    roles[role] = {
      size: input.roles?.[role]?.size ?? DEFAULT_TYPOGRAPHY.roles[role].size,
      lineHeight:
        input.roles?.[role]?.lineHeight ??
        DEFAULT_TYPOGRAPHY.roles[role].lineHeight,
      weight:
        input.roles?.[role]?.weight ?? DEFAULT_TYPOGRAPHY.roles[role].weight,
    };
  }

  return {
    fontSans: input.fontSans ?? DEFAULT_TYPOGRAPHY.fontSans,
    fontMono: input.fontMono ?? DEFAULT_TYPOGRAPHY.fontMono,
    roles,
  };
};

export const applyTypography = (root: HTMLElement, typography: TypographyConfig) => {
  root.style.setProperty("--font-sans", SANS_FONT_VALUES[typography.fontSans]);
  root.style.setProperty("--font-mono", MONO_FONT_VALUES[typography.fontMono]);
  for (const role of TYPOGRAPHY_ROLES) {
    const config = typography.roles[role];
    root.style.setProperty(`--type-${role}-size`, `${config.size}px`);
    root.style.setProperty(`--type-${role}-leading`, `${config.lineHeight}`);
    root.style.setProperty(`--type-${role}-weight`, `${config.weight}`);
  }
};

// Radius

export type RadiusRole =
  | "card"
  | "button"
  | "input"
  | "chip"
  | "modal"
  | "image";

export type RadiusConfig = Record<RadiusRole, number>;

export const RADIUS_STORAGE_ID = "starter-radius-settings-v1";

export const RADIUS_ROLES: RadiusRole[] = [
  "card",
  "button",
  "input",
  "chip",
  "modal",
  "image",
];

export const DEFAULT_RADIUS: RadiusConfig = {
  card: 20,
  button: 999,
  input: 14,
  chip: 999,
  modal: 28,
  image: 20,
};

export const mergeRadius = (input: Partial<RadiusConfig>): RadiusConfig => {
  const merged: RadiusConfig = { ...DEFAULT_RADIUS };
  for (const role of RADIUS_ROLES) {
    merged[role] = input[role] ?? DEFAULT_RADIUS[role];
  }
  return merged;
};

export const applyRadius = (root: HTMLElement, radius: RadiusConfig) => {
  for (const role of RADIUS_ROLES) {
    root.style.setProperty(`--radius-${role}`, `${radius[role]}px`);
  }
};

// Spacing

export type SpacingRole =
  | "page"
  | "panel"
  | "stack"
  | "inline"
  | "grid"
  | "control";

export type SpacingConfig = Record<SpacingRole, number>;

export const SPACING_STORAGE_ID = "starter-spacing-settings-v1";

export const SPACING_ROLES: SpacingRole[] = [
  "page",
  "panel",
  "stack",
  "inline",
  "grid",
  "control",
];

export const DEFAULT_SPACING: SpacingConfig = {
  page: 28,
  panel: 22,
  stack: 14,
  inline: 12,
  grid: 16,
  control: 12,
};

export const mergeSpacing = (input: Partial<SpacingConfig>): SpacingConfig => {
  const merged: SpacingConfig = { ...DEFAULT_SPACING };
  for (const role of SPACING_ROLES) {
    merged[role] = input[role] ?? DEFAULT_SPACING[role];
  }
  return merged;
};

export const applySpacing = (root: HTMLElement, spacing: SpacingConfig) => {
  for (const role of SPACING_ROLES) {
    root.style.setProperty(`--space-${role}`, `${spacing[role]}px`);
  }
};

// Shadows

export type ShadowRole = "surface" | "float" | "modal" | "focus" | "inset";

export type ShadowConfig = Record<ShadowRole, Themeable<string>>;

export const SHADOW_STORAGE_ID = "starter-shadow-settings-v1";

export const SHADOW_ROLES: ShadowRole[] = [
  "surface",
  "float",
  "modal",
  "focus",
  "inset",
];

export const DEFAULT_SHADOWS: ShadowConfig = {
  surface: {
    light:
      "0 1px 2px rgb(0 0 0 / 0.06), 0 1px 1px rgb(0 0 0 / 0.04)",
    dark:
      "0 1px 2px rgb(0 0 0 / 0.55), 0 1px 1px rgb(0 0 0 / 0.45)",
  },
  float: {
    light:
      "0 12px 30px rgb(0 0 0 / 0.12), 0 2px 8px rgb(0 0 0 / 0.06)",
    dark:
      "0 12px 30px rgb(0 0 0 / 0.65), 0 2px 10px rgb(0 0 0 / 0.45)",
  },
  modal: {
    light: "0 24px 70px rgb(0 0 0 / 0.18)",
    dark: "0 24px 70px rgb(0 0 0 / 0.75)",
  },
  focus: {
    light:
      "0 0 0 4px color-mix(in oklab, var(--ui-two) 35%, transparent)",
    dark:
      "0 0 0 4px color-mix(in oklab, var(--ui-two) 40%, transparent)",
  },
  inset: {
    light: "inset 0 1px 0 rgb(255 255 255 / 0.7)",
    dark: "inset 0 1px 0 rgb(255 255 255 / 0.06)",
  },
};

export const mergeShadows = (input: Partial<ShadowConfig>): ShadowConfig => {
  const merged: ShadowConfig = { ...DEFAULT_SHADOWS };
  for (const role of SHADOW_ROLES) {
    merged[role] = {
      light: input[role]?.light ?? DEFAULT_SHADOWS[role].light,
      dark: input[role]?.dark ?? DEFAULT_SHADOWS[role].dark,
    };
  }
  return merged;
};

export const applyShadows = (root: HTMLElement, shadows: ShadowConfig) => {
  for (const role of SHADOW_ROLES) {
    root.style.setProperty(`--shadow-${role}-light`, shadows[role].light);
    root.style.setProperty(`--shadow-${role}-dark`, shadows[role].dark);
  }
};

// Borders

export type BorderRole = "default" | "muted" | "strong" | "focus" | "input";
export type BorderColorRole = Exclude<BorderRole, "focus">;

export type BorderConfig = {
  widths: Record<BorderRole, number>;
  colors: Record<BorderColorRole, Themeable<string>>;
};

export const BORDER_STORAGE_ID = "starter-border-settings-v1";

export const BORDER_ROLES: BorderRole[] = [
  "default",
  "muted",
  "strong",
  "focus",
  "input",
];

export const BORDER_COLOR_ROLES: BorderColorRole[] = [
  "default",
  "muted",
  "strong",
  "input",
];

export const DEFAULT_BORDERS: BorderConfig = {
  widths: {
    default: 1,
    muted: 1,
    strong: 1,
    focus: 2,
    input: 1,
  },
  colors: {
    default: { light: "#cbd5e1", dark: "#334155" },
    muted: { light: "#e2e8f0", dark: "#1f2937" },
    strong: { light: "#94a3b8", dark: "#475569" },
    input: { light: "#cbd5e1", dark: "#334155" },
  },
};

export const mergeBorders = (input: Partial<BorderConfig>): BorderConfig => {
  const widths: Record<BorderRole, number> = { ...DEFAULT_BORDERS.widths };
  for (const role of BORDER_ROLES) {
    widths[role] = input.widths?.[role] ?? DEFAULT_BORDERS.widths[role];
  }

  const colors: Record<BorderColorRole, Themeable<string>> = {
    ...DEFAULT_BORDERS.colors,
  };
  for (const role of BORDER_COLOR_ROLES) {
    colors[role] = {
      light: input.colors?.[role]?.light ?? DEFAULT_BORDERS.colors[role].light,
      dark: input.colors?.[role]?.dark ?? DEFAULT_BORDERS.colors[role].dark,
    };
  }

  return { widths, colors };
};

export const applyBorders = (root: HTMLElement, borders: BorderConfig) => {
  for (const role of BORDER_ROLES) {
    root.style.setProperty(`--border-width-${role}`, `${borders.widths[role]}px`);
  }
  for (const role of BORDER_COLOR_ROLES) {
    root.style.setProperty(`--border-${role}-light`, borders.colors[role].light);
    root.style.setProperty(`--border-${role}-dark`, borders.colors[role].dark);
  }
};

// Motion

export type MotionRole =
  | "in"
  | "out"
  | "hover"
  | "press"
  | "layout"
  | "progress";

export type MotionRoleConfig = {
  duration: number;
  ease: string;
};

export type MotionConfig = Record<MotionRole, MotionRoleConfig>;

export const MOTION_STORAGE_ID = "starter-motion-settings-v1";

export const MOTION_ROLES: MotionRole[] = [
  "in",
  "out",
  "hover",
  "press",
  "layout",
  "progress",
];

export const DEFAULT_MOTION: MotionConfig = {
  in: { duration: 220, ease: "cubic-bezier(0, 0, 0.2, 1)" },
  out: { duration: 180, ease: "cubic-bezier(0.4, 0, 1, 1)" },
  hover: { duration: 150, ease: "cubic-bezier(0, 0, 0.2, 1)" },
  press: { duration: 90, ease: "cubic-bezier(0.4, 0, 0.2, 1)" },
  layout: { duration: 250, ease: "cubic-bezier(0.4, 0, 0.2, 1)" },
  progress: { duration: 900, ease: "linear" },
};

export const mergeMotion = (input: Partial<MotionConfig>): MotionConfig => {
  const merged: MotionConfig = { ...DEFAULT_MOTION };
  for (const role of MOTION_ROLES) {
    merged[role] = {
      duration: input[role]?.duration ?? DEFAULT_MOTION[role].duration,
      ease: input[role]?.ease ?? DEFAULT_MOTION[role].ease,
    };
  }
  return merged;
};

export const applyMotion = (root: HTMLElement, motion: MotionConfig) => {
  for (const role of MOTION_ROLES) {
    root.style.setProperty(
      `--motion-duration-${role}`,
      `${motion[role].duration}ms`,
    );
    root.style.setProperty(`--motion-ease-${role}`, motion[role].ease);
  }
};
