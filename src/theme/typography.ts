// Font families
export const fonts = {
  primary:
    'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  secondary:
    '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: '"Fira Code", "Cascadia Code", Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace',
  display:
    '"Cal Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};

// Font weights
export const fontWeights = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};

// Font sizes with responsive utilities
export const fontSizes = {
  xs: { fontSize: "0.75rem", lineHeight: "1rem" }, // 12px
  sm: { fontSize: "0.875rem", lineHeight: "1.25rem" }, // 14px
  base: { fontSize: "1rem", lineHeight: "1.5rem" }, // 16px
  lg: { fontSize: "1.125rem", lineHeight: "1.75rem" }, // 18px
  xl: { fontSize: "1.25rem", lineHeight: "1.75rem" }, // 20px
  "2xl": { fontSize: "1.5rem", lineHeight: "2rem" }, // 24px
  "3xl": { fontSize: "1.875rem", lineHeight: "2.25rem" }, // 30px
  "4xl": { fontSize: "2.25rem", lineHeight: "2.5rem" }, // 36px
  "5xl": { fontSize: "3rem", lineHeight: "1" }, // 48px
  "6xl": { fontSize: "3.75rem", lineHeight: "1" }, // 60px
  "7xl": { fontSize: "4.5rem", lineHeight: "1" }, // 72px
  "8xl": { fontSize: "6rem", lineHeight: "1" }, // 96px
  "9xl": { fontSize: "8rem", lineHeight: "1" }, // 128px
};

// Typography variants
export const typography = {
  // Display variants (for hero sections, main headings)
  display: {
    large: {
      fontFamily: fonts.display,
      fontSize: "4.5rem",
      lineHeight: "1.1",
      fontWeight: fontWeights.bold,
      letterSpacing: "-0.025em",
    },
    medium: {
      fontFamily: fonts.display,
      fontSize: "3.75rem",
      lineHeight: "1.1",
      fontWeight: fontWeights.bold,
      letterSpacing: "-0.025em",
    },
    small: {
      fontFamily: fonts.display,
      fontSize: "3rem",
      lineHeight: "1.2",
      fontWeight: fontWeights.semibold,
      letterSpacing: "-0.025em",
    },
  },

  // Headings
  heading: {
    h1: {
      fontFamily: fonts.primary,
      fontSize: "2.25rem",
      lineHeight: "2.5rem",
      fontWeight: fontWeights.bold,
      letterSpacing: "-0.025em",
    },
    h2: {
      fontFamily: fonts.primary,
      fontSize: "1.875rem",
      lineHeight: "2.25rem",
      fontWeight: fontWeights.bold,
      letterSpacing: "-0.025em",
    },
    h3: {
      fontFamily: fonts.primary,
      fontSize: "1.5rem",
      lineHeight: "2rem",
      fontWeight: fontWeights.semibold,
      letterSpacing: "-0.025em",
    },
    h4: {
      fontFamily: fonts.primary,
      fontSize: "1.25rem",
      lineHeight: "1.75rem",
      fontWeight: fontWeights.semibold,
    },
    h5: {
      fontFamily: fonts.primary,
      fontSize: "1.125rem",
      lineHeight: "1.75rem",
      fontWeight: fontWeights.medium,
    },
    h6: {
      fontFamily: fonts.primary,
      fontSize: "1rem",
      lineHeight: "1.5rem",
      fontWeight: fontWeights.medium,
    },
  },

  // Body text
  body: {
    large: {
      fontFamily: fonts.primary,
      fontSize: "1.125rem",
      lineHeight: "1.75rem",
      fontWeight: fontWeights.normal,
    },
    medium: {
      fontFamily: fonts.primary,
      fontSize: "1rem",
      lineHeight: "1.5rem",
      fontWeight: fontWeights.normal,
    },
    small: {
      fontFamily: fonts.primary,
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: fontWeights.normal,
    },
  },

  // Labels and captions
  label: {
    large: {
      fontFamily: fonts.primary,
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: fontWeights.medium,
    },
    medium: {
      fontFamily: fonts.primary,
      fontSize: "0.75rem",
      lineHeight: "1rem",
      fontWeight: fontWeights.medium,
    },
    small: {
      fontFamily: fonts.primary,
      fontSize: "0.625rem",
      lineHeight: "0.875rem",
      fontWeight: fontWeights.medium,
      letterSpacing: "0.025em",
      textTransform: "uppercase" as const,
    },
  },

  // Code and monospace
  code: {
    inline: {
      fontFamily: fonts.mono,
      fontSize: "0.875rem",
      fontWeight: fontWeights.medium,
      backgroundColor: "#f1f5f9",
      padding: "0.125rem 0.25rem",
      borderRadius: "0.25rem",
    },
    block: {
      fontFamily: fonts.mono,
      fontSize: "0.875rem",
      lineHeight: "1.5",
      fontWeight: fontWeights.normal,
    },
  },

  // Interactive elements
  interactive: {
    button: {
      fontFamily: fonts.primary,
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: fontWeights.medium,
    },
    link: {
      fontFamily: fonts.primary,
      fontSize: "1rem",
      lineHeight: "1.5rem",
      fontWeight: fontWeights.medium,
      textDecoration: "underline",
    },
    navigation: {
      fontFamily: fonts.primary,
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: fontWeights.medium,
    },
  },
};

// Responsive typography helpers
export const responsiveText = {
  xs: {
    fontSize: { base: "0.75rem", md: "0.875rem" },
    lineHeight: { base: "1rem", md: "1.25rem" },
  },
  sm: {
    fontSize: { base: "0.875rem", md: "1rem" },
    lineHeight: { base: "1.25rem", md: "1.5rem" },
  },
  base: {
    fontSize: { base: "1rem", md: "1.125rem" },
    lineHeight: { base: "1.5rem", md: "1.75rem" },
  },
  lg: {
    fontSize: { base: "1.125rem", md: "1.25rem" },
    lineHeight: { base: "1.75rem", md: "1.75rem" },
  },
  xl: {
    fontSize: { base: "1.25rem", md: "1.5rem" },
    lineHeight: { base: "1.75rem", md: "2rem" },
  },
  "2xl": {
    fontSize: { base: "1.5rem", md: "1.875rem", lg: "2.25rem" },
    lineHeight: { base: "2rem", md: "2.25rem", lg: "2.5rem" },
  },
  "3xl": {
    fontSize: { base: "1.875rem", md: "2.25rem", lg: "3rem" },
    lineHeight: { base: "2.25rem", md: "2.5rem", lg: "1" },
  },
};

// Typography utilities
export const textUtilities = {
  truncate: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap" as const,
  },
  lineClamp: (lines: number) => ({
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: lines,
    WebkitBoxOrient: "vertical" as const,
  }),
  gradient: (gradient: string) => ({
    background: gradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  }),
  shadow: {
    small: { textShadow: "0 1px 2px rgba(0, 0, 0, 0.1)" },
    medium: { textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)" },
    large: { textShadow: "0 4px 8px rgba(0, 0, 0, 0.15)" },
  },
};

export type TypographyVariant = keyof typeof typography;
export type FontFamily = keyof typeof fonts;
export type FontWeight = keyof typeof fontWeights;
