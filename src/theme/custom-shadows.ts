import { alpha } from "./css";
import { palette } from "./palette";

// Custom shadow presets với tên tiếng Việt
export const customShadows = {
  // Bóng đổ cho thẻ (cards)
  card: {
    nhe: "0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)",
    vua: "0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.06)",
    nang: "0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08)",
    manh: "0 16px 40px rgba(0, 0, 0, 0.16), 0 8px 16px rgba(0, 0, 0, 0.12)",
  },

  // Bóng đổ cho dropdown/menu
  dropdown: {
    nhe: "0 4px 16px rgba(0, 0, 0, 0.08)",
    vua: "0 8px 24px rgba(0, 0, 0, 0.12)",
    nang: "0 12px 32px rgba(0, 0, 0, 0.16)",
  },

  // Bóng đổ cho modal/dialog
  dialog: {
    nhe: "0 8px 32px rgba(0, 0, 0, 0.12)",
    vua: "0 16px 48px rgba(0, 0, 0, 0.16)",
    nang: "0 24px 64px rgba(0, 0, 0, 0.20)",
  },

  // Bóng đổ để tạo chiều sâu (elevation)
  elevation: {
    level1: "0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)",
    level2: "0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)",
    level3: "0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23)",
    level4: "0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22)",
    level5: "0 19px 38px rgba(0, 0, 0, 0.30), 0 15px 12px rgba(0, 0, 0, 0.22)",
  },

  // Bóng đổ có màu sắc (colored shadows)
  colored: {
    primary: {
      nhe: `0 4px 12px ${alpha(palette.primary[500], 0.2)}`,
      vua: `0 8px 24px ${alpha(palette.primary[500], 0.3)}`,
      nang: `0 16px 40px ${alpha(palette.primary[500], 0.4)}`,
    },
    success: {
      nhe: `0 4px 12px ${alpha(palette.success[500], 0.2)}`,
      vua: `0 8px 24px ${alpha(palette.success[500], 0.3)}`,
      nang: `0 16px 40px ${alpha(palette.success[500], 0.4)}`,
    },
    warning: {
      nhe: `0 4px 12px ${alpha(palette.warning[500], 0.2)}`,
      vua: `0 8px 24px ${alpha(palette.warning[500], 0.3)}`,
      nang: `0 16px 40px ${alpha(palette.warning[500], 0.4)}`,
    },
    error: {
      nhe: `0 4px 12px ${alpha(palette.error[500], 0.2)}`,
      vua: `0 8px 24px ${alpha(palette.error[500], 0.3)}`,
      nang: `0 16px 40px ${alpha(palette.error[500], 0.4)}`,
    },
  },

  // Bóng đổ neon/glow
  glow: {
    primary: `0 0 20px ${alpha(palette.primary[500], 0.5)}`,
    success: `0 0 20px ${alpha(palette.success[500], 0.5)}`,
    warning: `0 0 20px ${alpha(palette.warning[500], 0.5)}`,
    error: `0 0 20px ${alpha(palette.error[500], 0.5)}`,
    white: "0 0 20px rgba(255, 255, 255, 0.6)",
    blue: "0 0 20px rgba(59, 130, 246, 0.6)",
    purple: "0 0 20px rgba(168, 85, 247, 0.6)",
  },

  // Bóng đổ glass/glassmorphism
  glass: {
    nhe: "0 8px 32px rgba(31, 38, 135, 0.15)",
    vua: "0 8px 32px rgba(31, 38, 135, 0.25)",
    nang: "0 8px 32px rgba(31, 38, 135, 0.35)",
  },

  // Bóng đổ inner (bóng trong)
  inner: {
    nhe: "inset 0 2px 4px rgba(0, 0, 0, 0.06)",
    vua: "inset 0 4px 8px rgba(0, 0, 0, 0.12)",
    nang: "inset 0 8px 16px rgba(0, 0, 0, 0.18)",
  },

  // Bóng đổ đặc biệt cho button
  button: {
    default: "0 2px 4px rgba(0, 0, 0, 0.1)",
    hover: "0 4px 12px rgba(0, 0, 0, 0.15)",
    active: "0 1px 2px rgba(0, 0, 0, 0.1)",
    focus: `0 0 0 3px ${alpha(palette.primary[500], 0.3)}`,
  },

  // Bóng đổ cho navigation
  nav: {
    top: "0 2px 8px rgba(0, 0, 0, 0.08)",
    bottom: "0 -2px 8px rgba(0, 0, 0, 0.08)",
    sidebar: "2px 0 8px rgba(0, 0, 0, 0.08)",
  },

  // Bóng đổ cho floating elements
  floating: {
    nhe: "0 4px 20px rgba(0, 0, 0, 0.08)",
    vua: "0 8px 40px rgba(0, 0, 0, 0.12)",
    nang: "0 16px 60px rgba(0, 0, 0, 0.16)",
  },

  // Neumorphism shadows
  neumorphism: {
    light: {
      raised: "8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff",
      pressed: "inset 8px 8px 16px #d1d9e6, inset -8px -8px 16px #ffffff",
    },
    dark: {
      raised: "8px 8px 16px #0a0a0a, -8px -8px 16px #2a2a2a",
      pressed: "inset 8px 8px 16px #0a0a0a, inset -8px -8px 16px #2a2a2a",
    },
  },
};

// Utility functions để tạo custom shadow
export const createShadow = (
  offsetX: number,
  offsetY: number,
  blurRadius: number,
  spreadRadius: number = 0,
  color: string = "rgba(0, 0, 0, 0.1)"
) => {
  return `${offsetX}px ${offsetY}px ${blurRadius}px ${spreadRadius}px ${color}`;
};

export const createDropShadow = (
  offsetX: number,
  offsetY: number,
  blurRadius: number,
  color: string = "rgba(0, 0, 0, 0.1)"
) => {
  return `drop-shadow(${offsetX}px ${offsetY}px ${blurRadius}px ${color})`;
};

export const combineShadows = (...shadows: string[]) => {
  return shadows.filter(Boolean).join(", ");
};

// Theme-aware shadow helpers
export const getThemedShadow = (
  level: "nhe" | "vua" | "nang",
  isDark: boolean = false
) => {
  if (isDark) {
    const darkShadows = {
      nhe: "0 2px 8px rgba(0, 0, 0, 0.3)",
      vua: "0 4px 16px rgba(0, 0, 0, 0.4)",
      nang: "0 8px 32px rgba(0, 0, 0, 0.5)",
    };
    return darkShadows[level];
  }

  return customShadows.card[level];
};

export const getColoredShadow = (
  color: keyof typeof customShadows.colored,
  level: "nhe" | "vua" | "nang"
) => {
  return customShadows.colored[color]?.[level] || customShadows.card[level];
};

// Export types
export type ShadowLevel = "nhe" | "vua" | "nang";
export type ShadowColor = keyof typeof customShadows.colored;
export type CustomShadowVariant = keyof typeof customShadows;
