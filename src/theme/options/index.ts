// Theme options exports
// Central export point cho tất cả các theme options

// Color và style presets
export * from "./presets";

// Contrast và accessibility options
export * from "./contrast";

// Dark mode options và utilities
export * from "./dark-mode";

// Combined default options
export const themeOptions = {
  // Từ presets.ts
  colors: {
    default: "default",
    available: [
      "default",
      "emerald",
      "violet",
      "rose",
      "amber",
      "cyan",
      "indigo",
      "pink",
      "teal",
      "orange",
      "sky",
      "purple",
    ],
  },

  gradients: {
    default: "ocean",
    available: [
      "ocean",
      "sunset",
      "forest",
      "aurora",
      "volcano",
      "galaxy",
      "neon",
      "mint",
    ],
  },

  borderRadius: {
    default: "medium",
    available: ["none", "small", "medium", "large", "full"],
  },

  fontFamily: {
    default: "inter",
    available: ["inter", "poppins", "roboto", "system", "monospace"],
  },

  // Từ contrast.ts
  contrast: {
    default: "normal",
    available: ["normal", "high", "low"],
  },

  // Từ dark-mode.ts
  darkMode: {
    mode: {
      default: "auto",
      available: ["light", "dark", "auto"],
    },
    scheme: {
      default: "material",
      available: ["material", "oled", "soft", "blue"],
    },
    transition: {
      default: "smooth",
      available: ["none", "fade", "smooth", "bounce"],
    },
  },
} as const;

// Quick access helpers
export const getDefaultThemeOptions = () => ({
  colorPreset: themeOptions.colors.default,
  gradientPreset: themeOptions.gradients.default,
  borderRadiusPreset: themeOptions.borderRadius.default,
  fontFamilyPreset: themeOptions.fontFamily.default,
  contrastLevel: themeOptions.contrast.default,
  darkModeOption: themeOptions.darkMode.mode.default,
  darkModeScheme: themeOptions.darkMode.scheme.default,
  darkModeTransition: themeOptions.darkMode.transition.default,
});

// Validation helpers
export const isValidColorPreset = (
  preset: string
): preset is keyof typeof import("./presets").colorPresets => {
  return themeOptions.colors.available.includes(preset as any);
};

export const isValidGradientPreset = (
  preset: string
): preset is keyof typeof import("./presets").gradientPresets => {
  return themeOptions.gradients.available.includes(preset as any);
};

export const isValidContrastLevel = (
  level: string
): level is keyof typeof import("./contrast").contrastLevels => {
  return themeOptions.contrast.available.includes(level as any);
};

export const isValidDarkModeOption = (
  option: string
): option is keyof typeof import("./dark-mode").darkModeOptions => {
  return themeOptions.darkMode.mode.available.includes(option as any);
};

// Type exports for convenience
export type {
  ColorPreset,
  GradientPreset,
  BorderRadiusPreset,
  FontFamilyPreset,
} from "./presets";

export type { ContrastLevel } from "./contrast";

export type {
  DarkModeOption,
  DarkModeScheme,
  DarkModeTransition,
  AutoSchedulePreset,
} from "./dark-mode";
