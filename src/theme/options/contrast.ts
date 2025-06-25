// Contrast options cho accessibility và theme system

export const contrastLevels = {
  normal: {
    name: "Bình thường",
    value: "normal",
    description: "Độ tương phản tiêu chuẩn cho sử dụng thông thường",
    textContrast: 4.5, // WCAG AA standard
    bgOpacity: 1,
    borderOpacity: 0.12,
  },

  high: {
    name: "Cao",
    value: "high",
    description: "Độ tương phản cao cho người khiếm thị hoặc môi trường sáng",
    textContrast: 7, // WCAG AAA standard
    bgOpacity: 1,
    borderOpacity: 0.24,
  },

  low: {
    name: "Thấp",
    value: "low",
    description: "Độ tương phản thấp cho giao diện mềm mại",
    textContrast: 3, // Minimum readable
    bgOpacity: 0.8,
    borderOpacity: 0.08,
  },
} as const;

export type ContrastLevel = keyof typeof contrastLevels;

// Màu sắc tương phản cho từng level
export const contrastColors = {
  normal: {
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)",
    },
    background: {
      paper: "#ffffff",
      default: "#f5f5f5",
      neutral: "#fafafa",
    },
    border: {
      light: "rgba(0, 0, 0, 0.12)",
      main: "rgba(0, 0, 0, 0.23)",
      dark: "rgba(0, 0, 0, 0.42)",
    },
  },

  high: {
    text: {
      primary: "rgba(0, 0, 0, 1)",
      secondary: "rgba(0, 0, 0, 0.8)",
      disabled: "rgba(0, 0, 0, 0.5)",
    },
    background: {
      paper: "#ffffff",
      default: "#f0f0f0",
      neutral: "#e8e8e8",
    },
    border: {
      light: "rgba(0, 0, 0, 0.24)",
      main: "rgba(0, 0, 0, 0.42)",
      dark: "rgba(0, 0, 0, 0.6)",
    },
  },

  low: {
    text: {
      primary: "rgba(0, 0, 0, 0.7)",
      secondary: "rgba(0, 0, 0, 0.45)",
      disabled: "rgba(0, 0, 0, 0.28)",
    },
    background: {
      paper: "#ffffff",
      default: "#f8f8f8",
      neutral: "#fcfcfc",
    },
    border: {
      light: "rgba(0, 0, 0, 0.08)",
      main: "rgba(0, 0, 0, 0.16)",
      dark: "rgba(0, 0, 0, 0.32)",
    },
  },
} as const;

// Dark mode contrast colors
export const darkContrastColors = {
  normal: {
    text: {
      primary: "rgba(255, 255, 255, 0.87)",
      secondary: "rgba(255, 255, 255, 0.6)",
      disabled: "rgba(255, 255, 255, 0.38)",
    },
    background: {
      paper: "#1e1e1e",
      default: "#121212",
      neutral: "#1a1a1a",
    },
    border: {
      light: "rgba(255, 255, 255, 0.12)",
      main: "rgba(255, 255, 255, 0.23)",
      dark: "rgba(255, 255, 255, 0.42)",
    },
  },

  high: {
    text: {
      primary: "rgba(255, 255, 255, 1)",
      secondary: "rgba(255, 255, 255, 0.8)",
      disabled: "rgba(255, 255, 255, 0.5)",
    },
    background: {
      paper: "#000000",
      default: "#0a0a0a",
      neutral: "#141414",
    },
    border: {
      light: "rgba(255, 255, 255, 0.24)",
      main: "rgba(255, 255, 255, 0.42)",
      dark: "rgba(255, 255, 255, 0.6)",
    },
  },

  low: {
    text: {
      primary: "rgba(255, 255, 255, 0.7)",
      secondary: "rgba(255, 255, 255, 0.45)",
      disabled: "rgba(255, 255, 255, 0.28)",
    },
    background: {
      paper: "#2a2a2a",
      default: "#1f1f1f",
      neutral: "#252525",
    },
    border: {
      light: "rgba(255, 255, 255, 0.08)",
      main: "rgba(255, 255, 255, 0.16)",
      dark: "rgba(255, 255, 255, 0.32)",
    },
  },
} as const;

// Utility functions
export const getContrastLevel = (level: ContrastLevel) => contrastLevels[level];

export const getContrastColors = (level: ContrastLevel, isDark = false) => {
  return isDark ? darkContrastColors[level] : contrastColors[level];
};

export const calculateContrastRatio = (): number => {
  // Simplified contrast ratio calculation
  // In real implementation, you'd parse hex/rgb colors and calculate luminance
  // This is a placeholder that returns the configured contrast ratio
  const level = Object.values(contrastLevels).find((l) => l.value === "normal");
  return level?.textContrast || 4.5;
};

export const isAccessible = (
  contrastRatio: number,
  level: "AA" | "AAA" = "AA"
): boolean => {
  const minRatio = level === "AAA" ? 7 : 4.5;
  return contrastRatio >= minRatio;
};

// CSS custom properties cho contrast
export const contrastCSSVars = (level: ContrastLevel, isDark = false) => {
  const colors = getContrastColors(level, isDark);
  const levelConfig = getContrastLevel(level);

  return {
    "--contrast-level": level,
    "--text-contrast-ratio": levelConfig.textContrast,
    "--bg-opacity": levelConfig.bgOpacity,
    "--border-opacity": levelConfig.borderOpacity,
    "--text-primary": colors.text.primary,
    "--text-secondary": colors.text.secondary,
    "--text-disabled": colors.text.disabled,
    "--bg-paper": colors.background.paper,
    "--bg-default": colors.background.default,
    "--bg-neutral": colors.background.neutral,
    "--border-light": colors.border.light,
    "--border-main": colors.border.main,
    "--border-dark": colors.border.dark,
  };
};

export const defaultContrastPreset = "normal" as ContrastLevel;
