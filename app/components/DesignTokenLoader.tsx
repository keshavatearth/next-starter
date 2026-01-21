"use client";

import { useEffect } from "react";
import {
  applyBorders,
  applyColors,
  applyMotion,
  applyRadius,
  applyShadows,
  applySpacing,
  applyTypography,
  BORDER_STORAGE_ID,
  type BorderConfig,
  COLOR_STORAGE_ID,
  type ColorConfig,
  MOTION_STORAGE_ID,
  type MotionConfig,
  RADIUS_STORAGE_ID,
  type RadiusConfig,
  SHADOW_STORAGE_ID,
  type ShadowConfig,
  SPACING_STORAGE_ID,
  type SpacingConfig,
  TYPOGRAPHY_STORAGE_ID,
  type TypographyConfig,
  mergeBorders,
  mergeColors,
  mergeMotion,
  mergeRadius,
  mergeShadows,
  mergeSpacing,
  mergeTypography,
  safeJsonParse,
} from "./designTokens";

export default function DesignTokenLoader() {
  useEffect(() => {
    const root = document.documentElement;

    const storedColors = window.localStorage.getItem(COLOR_STORAGE_ID);
    if (storedColors) {
      const parsed = safeJsonParse<Partial<ColorConfig>>(storedColors);
      if (parsed) {
        applyColors(root, mergeColors(parsed));
      }
    }

    const storedTypography = window.localStorage.getItem(TYPOGRAPHY_STORAGE_ID);
    if (storedTypography) {
      const parsed = safeJsonParse<Partial<TypographyConfig>>(storedTypography);
      if (parsed) {
        applyTypography(root, mergeTypography(parsed));
      }
    }

    const storedRadius = window.localStorage.getItem(RADIUS_STORAGE_ID);
    if (storedRadius) {
      const parsed = safeJsonParse<Partial<RadiusConfig>>(storedRadius);
      if (parsed) {
        applyRadius(root, mergeRadius(parsed));
      }
    }

    const storedSpacing = window.localStorage.getItem(SPACING_STORAGE_ID);
    if (storedSpacing) {
      const parsed = safeJsonParse<Partial<SpacingConfig>>(storedSpacing);
      if (parsed) {
        applySpacing(root, mergeSpacing(parsed));
      }
    }

    const storedShadows = window.localStorage.getItem(SHADOW_STORAGE_ID);
    if (storedShadows) {
      const parsed = safeJsonParse<Partial<ShadowConfig>>(storedShadows);
      if (parsed) {
        applyShadows(root, mergeShadows(parsed));
      }
    }

    const storedBorders = window.localStorage.getItem(BORDER_STORAGE_ID);
    if (storedBorders) {
      const parsed = safeJsonParse<Partial<BorderConfig>>(storedBorders);
      if (parsed) {
        applyBorders(root, mergeBorders(parsed));
      }
    }

    const storedMotion = window.localStorage.getItem(MOTION_STORAGE_ID);
    if (storedMotion) {
      const parsed = safeJsonParse<Partial<MotionConfig>>(storedMotion);
      if (parsed) {
        applyMotion(root, mergeMotion(parsed));
      }
    }
  }, []);

  return null;
}
