// Base shadow colors
const shadowColors = {
  light: "rgba(0, 0, 0, 0.1)",
  medium: "rgba(0, 0, 0, 0.15)",
  dark: "rgba(0, 0, 0, 0.2)",
  colored: {
    primary: "rgba(59, 130, 246, 0.3)",
    secondary: "rgba(168, 85, 247, 0.3)",
    success: "rgba(16, 185, 129, 0.3)",
    warning: "rgba(245, 158, 11, 0.3)",
    error: "rgba(239, 68, 68, 0.3)",
  },
};

// Standard elevation shadows
export const shadows = {
  none: "none",

  // Subtle shadows
  xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",

  // Default shadow
  default:
    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",

  // Medium shadows
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",

  // Large shadows
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  "3xl": "0 35px 60px -12px rgba(0, 0, 0, 0.35)",

  // Inner shadow
  inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",

  // Drop shadows
  drop: {
    sm: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))",
    default: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))",
    md: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))",
    lg: "drop-shadow(0 10px 15px rgba(0, 0, 0, 0.1))",
    xl: "drop-shadow(0 20px 25px rgba(0, 0, 0, 0.15))",
    "2xl": "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.25))",
  },
};

// Colored shadows for special effects
export const coloredShadows = {
  primary: {
    sm: `0 4px 6px -1px ${shadowColors.colored.primary}, 0 2px 4px -1px rgba(59, 130, 246, 0.1)`,
    md: `0 10px 15px -3px ${shadowColors.colored.primary}, 0 4px 6px -2px rgba(59, 130, 246, 0.1)`,
    lg: `0 20px 25px -5px ${shadowColors.colored.primary}, 0 10px 10px -5px rgba(59, 130, 246, 0.1)`,
    xl: `0 25px 50px -12px ${shadowColors.colored.primary}`,
  },
  secondary: {
    sm: `0 4px 6px -1px ${shadowColors.colored.secondary}, 0 2px 4px -1px rgba(168, 85, 247, 0.1)`,
    md: `0 10px 15px -3px ${shadowColors.colored.secondary}, 0 4px 6px -2px rgba(168, 85, 247, 0.1)`,
    lg: `0 20px 25px -5px ${shadowColors.colored.secondary}, 0 10px 10px -5px rgba(168, 85, 247, 0.1)`,
    xl: `0 25px 50px -12px ${shadowColors.colored.secondary}`,
  },
  success: {
    sm: `0 4px 6px -1px ${shadowColors.colored.success}, 0 2px 4px -1px rgba(16, 185, 129, 0.1)`,
    md: `0 10px 15px -3px ${shadowColors.colored.success}, 0 4px 6px -2px rgba(16, 185, 129, 0.1)`,
    lg: `0 20px 25px -5px ${shadowColors.colored.success}, 0 10px 10px -5px rgba(16, 185, 129, 0.1)`,
    xl: `0 25px 50px -12px ${shadowColors.colored.success}`,
  },
  warning: {
    sm: `0 4px 6px -1px ${shadowColors.colored.warning}, 0 2px 4px -1px rgba(245, 158, 11, 0.1)`,
    md: `0 10px 15px -3px ${shadowColors.colored.warning}, 0 4px 6px -2px rgba(245, 158, 11, 0.1)`,
    lg: `0 20px 25px -5px ${shadowColors.colored.warning}, 0 10px 10px -5px rgba(245, 158, 11, 0.1)`,
    xl: `0 25px 50px -12px ${shadowColors.colored.warning}`,
  },
  error: {
    sm: `0 4px 6px -1px ${shadowColors.colored.error}, 0 2px 4px -1px rgba(239, 68, 68, 0.1)`,
    md: `0 10px 15px -3px ${shadowColors.colored.error}, 0 4px 6px -2px rgba(239, 68, 68, 0.1)`,
    lg: `0 20px 25px -5px ${shadowColors.colored.error}, 0 10px 10px -5px rgba(239, 68, 68, 0.1)`,
    xl: `0 25px 50px -12px ${shadowColors.colored.error}`,
  },
};

// Glow effects
export const glowShadows = {
  primary: `0 0 20px ${shadowColors.colored.primary}`,
  secondary: `0 0 20px ${shadowColors.colored.secondary}`,
  success: `0 0 20px ${shadowColors.colored.success}`,
  warning: `0 0 20px ${shadowColors.colored.warning}`,
  error: `0 0 20px ${shadowColors.colored.error}`,
  white: "0 0 20px rgba(255, 255, 255, 0.5)",
};

// Inset shadows for depth
export const insetShadows = {
  sm: "inset 0 1px 2px rgba(0, 0, 0, 0.05)",
  default: "inset 0 2px 4px rgba(0, 0, 0, 0.06)",
  md: "inset 0 4px 6px rgba(0, 0, 0, 0.07)",
  lg: "inset 0 8px 16px rgba(0, 0, 0, 0.1)",
};

// Neumorphism shadows
export const neumorphismShadows = {
  light: {
    raised: "8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff",
    inset: "inset 8px 8px 16px #d1d9e6, inset -8px -8px 16px #ffffff",
  },
  dark: {
    raised: "8px 8px 16px #0a0a0a, -8px -8px 16px #2a2a2a",
    inset: "inset 8px 8px 16px #0a0a0a, inset -8px -8px 16px #2a2a2a",
  },
};

// Layered shadows for complex depth
export const layeredShadows = {
  floating: [
    "0 2px 4px rgba(0, 0, 0, 0.02)",
    "0 8px 16px rgba(0, 0, 0, 0.06)",
    "0 16px 24px rgba(0, 0, 0, 0.04)",
    "0 24px 32px rgba(0, 0, 0, 0.03)",
  ].join(", "),

  modal: [
    "0 4px 6px rgba(0, 0, 0, 0.07)",
    "0 10px 20px rgba(0, 0, 0, 0.04)",
    "0 20px 40px rgba(0, 0, 0, 0.05)",
  ].join(", "),

  hero: [
    "0 10px 20px rgba(0, 0, 0, 0.1)",
    "0 20px 40px rgba(0, 0, 0, 0.08)",
    "0 40px 80px rgba(0, 0, 0, 0.06)",
  ].join(", "),
};

// Animation shadows for hover states
export const animationShadows = {
  hover: {
    from: shadows.sm,
    to: shadows.lg,
  },
  press: {
    from: shadows.md,
    to: shadows.xs,
  },
  float: {
    from: shadows.md,
    to: shadows.xl,
  },
};

// Utility functions
export const createCustomShadow = (
  offsetX: number,
  offsetY: number,
  blurRadius: number,
  spreadRadius: number = 0,
  color: string = "rgba(0, 0, 0, 0.1)"
) => {
  return `${offsetX}px ${offsetY}px ${blurRadius}px ${spreadRadius}px ${color}`;
};

export const combineShadows = (...shadows: string[]) => {
  return shadows.join(", ");
};

export type ShadowSize = keyof typeof shadows;
export type ColoredShadowVariant = keyof typeof coloredShadows;
export type GlowShadowVariant = keyof typeof glowShadows;
