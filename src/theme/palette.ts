export const palette = {
  // Primary Colors - Simpler blues
  primary: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },

  // Secondary Colors - Minimal grays
  secondary: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },

  // Success Colors - Minimal green
  success: {
    50: "#f0fdf4",
    100: "#dcfce7",
    200: "#bbf7d0",
    300: "#86efac",
    400: "#4ade80",
    500: "#22c55e",
    600: "#16a34a",
    700: "#15803d",
    800: "#166534",
    900: "#14532d",
    950: "#052e16",
  },

  // Warning Colors - Minimal orange
  warning: {
    50: "#fffbeb",
    100: "#fef3c7",
    200: "#fde68a",
    300: "#fcd34d",
    400: "#fbbf24",
    500: "#f59e0b",
    600: "#d97706",
    700: "#b45309",
    800: "#92400e",
    900: "#78350f",
    950: "#451a03",
  },

  // Error Colors - Minimal red
  error: {
    50: "#fef2f2",
    100: "#fee2e2",
    200: "#fecaca",
    300: "#fca5a5",
    400: "#f87171",
    500: "#ef4444",
    600: "#dc2626",
    700: "#b91c1c",
    800: "#991b1b",
    900: "#7f1d1d",
    950: "#450a0a",
  },

  // Info Colors - Same as primary
  info: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },

  // Gray Colors - Clean minimal grays
  gray: {
    50: "#fafafa",
    100: "#f4f4f5",
    200: "#e4e4e7",
    300: "#d4d4d8",
    400: "#a1a1aa",
    500: "#71717a",
    600: "#52525b",
    700: "#3f3f46",
    800: "#27272a",
    900: "#18181b",
    950: "#09090b",
  },

  // Gradients
  gradients: {
    primary: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    secondary: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    success: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    warning: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    error: "linear-gradient(135deg, #ff8a80 0%, #ff5722 100%)",
    info: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",

    // Special gradients
    ocean: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    sunset: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    forest: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)",
    aurora: "linear-gradient(135deg, #00c9ff 0%, #92fe9d 100%)",
    neon: "linear-gradient(135deg, #fc00ff 0%, #00dbde 100%)",
    cosmic: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },

  // Common colors
  common: {
    black: "#000000",
    white: "#ffffff",
  },

  // Background colors - Completely white for light mode
  background: {
    default: "#ffffff",
    paper: "#ffffff",
    neutral: "#fafafa",
    dark: "#18181b",
  },

  // Text colors - High contrast for readability
  text: {
    primary: "#18181b",
    secondary: "#71717a",
    disabled: "#a1a1aa",
    inverse: "#ffffff",
  },

  // Action colors - Minimal hover states
  action: {
    active: "#18181b",
    hover: "#f4f4f5",
    selected: "#f1f5f9",
    disabled: "#e4e4e7",
    disabledBackground: "#f4f4f5",
    focus: "#e2e8f0",
  },

  // Divider - Very light
  divider: "#e4e4e7",
} as const;

export type PaletteColor = keyof typeof palette;
export type PaletteShade = keyof typeof palette.primary;
