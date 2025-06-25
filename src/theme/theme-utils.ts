/**
 * Theme utilities - Unified theme system helper functions
 * Cung cấp các utility functions để sử dụng theme một cách nhất quán
 */

import { palette } from "./palette";
import { colorPresets } from "./options/presets";
import type { ColorPreset } from "./index";

// Theme color utilities
export const themeUtils = {
  /**
   * Get current primary color từ CSS variables
   */
  getPrimaryColor: (): string => {
    return getComputedStyle(document.documentElement)
      .getPropertyValue("--primary-color")
      .trim();
  },

  /**
   * Get primary color shade
   */
  getPrimaryShade: (shade: number): string => {
    return getComputedStyle(document.documentElement)
      .getPropertyValue(`--primary-${shade}`)
      .trim();
  },

  /**
   * Get theme colors based on current mode
   */
  getThemeColors: () => {
    const isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? palette.background.dark : palette.background.default,
      text: isDark ? palette.text.inverse : palette.text.primary,
      border: palette.divider,
      isDark,
    };
  },

  /**
   * Generate CSS variables object for dynamic styling
   */
  getCSSVariables: (colorPreset: ColorPreset) => {
    const colors = colorPresets[colorPreset];
    return {
      "--primary-color": colors.primary,
      "--primary-rgb": hexToRgb(colors.primary),
    };
  },

  /**
   * Apply theme classes based on variant
   */
  getVariantClasses: (
    variant: "primary" | "success" | "warning" | "error" | "info"
  ) => {
    const baseClasses = {
      primary: {
        bg: "bg-primary-500",
        text: "text-primary-600",
        border: "border-primary-500",
        hover: "hover:bg-primary-600",
        ring: "ring-primary-500",
      },
      success: {
        bg: "bg-success-500",
        text: "text-success-600",
        border: "border-success-500",
        hover: "hover:bg-success-600",
        ring: "ring-success-500",
      },
      warning: {
        bg: "bg-warning-500",
        text: "text-warning-600",
        border: "border-warning-500",
        hover: "hover:bg-warning-600",
        ring: "ring-warning-500",
      },
      error: {
        bg: "bg-error-500",
        text: "text-error-600",
        border: "border-error-500",
        hover: "hover:bg-error-600",
        ring: "ring-error-500",
      },
      info: {
        bg: "bg-info-500",
        text: "text-info-600",
        border: "border-info-500",
        hover: "hover:bg-info-600",
        ring: "ring-info-500",
      },
    };

    return baseClasses[variant];
  },

  /**
   * Get consistent spacing classes
   */
  getSpacing: (size: "sm" | "md" | "lg" | "xl") => {
    const spacing = {
      sm: {
        padding: "p-2",
        margin: "m-2",
        gap: "gap-2",
      },
      md: {
        padding: "p-4",
        margin: "m-4",
        gap: "gap-4",
      },
      lg: {
        padding: "p-6",
        margin: "m-6",
        gap: "gap-6",
      },
      xl: {
        padding: "p-8",
        margin: "m-8",
        gap: "gap-8",
      },
    };

    return spacing[size];
  },

  /**
   * Get theme-aware shadow classes
   */
  getShadow: (intensity: "soft" | "medium" | "large" | "primary") => {
    return `shadow-${intensity}`;
  },
};

// Helper functions
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `${r}, ${g}, ${b}`;
  }
  return "0, 0, 0";
}

/**
 * Class name builder với theme support
 */
export function buildThemeClasses(
  ...classes: (string | undefined | false)[]
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Theme-aware conditional classes
 */
export function themeConditional(
  lightClass: string,
  darkClass: string,
  condition?: boolean
): string {
  if (condition === false) return "";

  const isDark = document.documentElement.classList.contains("dark");
  return isDark ? darkClass : lightClass;
}

/**
 * Export các preset colors để dễ sử dụng
 */
export { colorPresets } from "./options/presets";
export { palette } from "./palette";

/**
 * Default export
 */
export default themeUtils;
