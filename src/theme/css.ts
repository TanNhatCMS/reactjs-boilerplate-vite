import { palette } from "./palette";

// Alpha utility function
export const alpha = (color: string, opacity: number): string => {
  // Handle hex colors
  if (color.startsWith("#")) {
    const hex = color.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  // Handle rgb/rgba colors
  if (color.startsWith("rgb")) {
    const values = color.match(/\d+/g);
    if (values && values.length >= 3) {
      return `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${opacity})`;
    }
  }

  return color;
};

// Background blur utility
interface BgBlurProps {
  color?: string;
  blur?: number;
  opacity?: number;
  imgUrl?: string;
}

export function bgBlur(props?: BgBlurProps) {
  const color = props?.color || palette.common.black;
  const blur = props?.blur || 6;
  const opacity = props?.opacity || 0.8;
  const imgUrl = props?.imgUrl;

  if (imgUrl) {
    return {
      position: "relative" as const,
      backgroundImage: `url(${imgUrl})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      "&:before": {
        position: "absolute" as const,
        top: 0,
        left: 0,
        zIndex: 9,
        content: '""',
        width: "100%",
        height: "100%",
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        backgroundColor: alpha(color, opacity),
      },
    };
  }

  return {
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    backgroundColor: alpha(color, opacity),
  };
}

// Background gradient utility
interface BgGradientProps {
  color?: string;
  imgUrl?: string;
  direction?: string;
}

export function bgGradient(props?: BgGradientProps) {
  const direction = props?.direction || "to bottom";
  const color = props?.color || alpha(palette.gray[900], 0.8);
  const imgUrl = props?.imgUrl;

  if (imgUrl) {
    return {
      background: `linear-gradient(${direction}, ${color}, ${color}), url(${imgUrl})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
  }

  return {
    background: `linear-gradient(${direction}, ${color}, transparent)`,
  };
}

// Text gradient utility
export function textGradient(gradient: string) {
  return {
    background: gradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    display: "inline-block",
  };
}

// Hide scrollbar utility
export const hideScroll = {
  msOverflowStyle: "none",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": {
    display: "none",
  },
};

// Paper utility (card-like styling)
interface PaperProps {
  background?: string;
  radius?: number;
  shadow?: string;
}

export function paper(props?: PaperProps) {
  const background = props?.background || palette.background.paper;
  const radius = props?.radius || 12;
  const shadow = props?.shadow || "0 4px 6px -1px rgba(0, 0, 0, 0.1)";

  return {
    backgroundColor: background,
    borderRadius: `${radius}px`,
    boxShadow: shadow,
  };
}

// Menu item utility
export const menuItem = {
  display: "flex",
  alignItems: "center",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    backgroundColor: palette.action.hover,
  },
  "&:active": {
    backgroundColor: palette.action.selected,
  },
};

// Glassmorphism utility
interface GlassmorphismProps {
  blur?: number;
  opacity?: number;
  border?: boolean;
  borderColor?: string;
}

export function glassmorphism(props?: GlassmorphismProps) {
  const blur = props?.blur || 10;
  const opacity = props?.opacity || 0.1;
  const border = props?.border ?? true;
  const borderColor = props?.borderColor || alpha(palette.common.white, 0.2);

  return {
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    backgroundColor: alpha(palette.common.white, opacity),
    ...(border && {
      border: `1px solid ${borderColor}`,
    }),
  };
}

// Transition utilities
export const transitions = {
  smooth: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  fast: "all 0.15s ease-in-out",
  slow: "all 0.5s ease-in-out",
  bounce: "all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  easeIn: "all 0.3s ease-in",
  easeOut: "all 0.3s ease-out",
  easeInOut: "all 0.3s ease-in-out",
};

// Focus ring utility
export const focusRing = {
  outline: "none",
  "&:focus": {
    outline: "none",
    boxShadow: `0 0 0 3px ${alpha(palette.primary[500], 0.3)}`,
  },
  "&:focus-visible": {
    outline: "none",
    boxShadow: `0 0 0 3px ${alpha(palette.primary[500], 0.3)}`,
  },
};

// Hover lift effect
export const hoverLift = {
  transition: transitions.smooth,
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  },
};

// Scale on hover
export const hoverScale = {
  transition: transitions.smooth,
  "&:hover": {
    transform: "scale(1.05)",
  },
};

// Pulse animation
export const pulse = {
  animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
    },
    "50%": {
      opacity: 0.5,
    },
  },
};

// Spin animation
export const spin = {
  animation: "spin 1s linear infinite",
  "@keyframes spin": {
    from: {
      transform: "rotate(0deg)",
    },
    to: {
      transform: "rotate(360deg)",
    },
  },
};

// Fade in animation
export const fadeIn = {
  animation: "fadeIn 0.5s ease-in-out",
  "@keyframes fadeIn": {
    from: {
      opacity: 0,
    },
    to: {
      opacity: 1,
    },
  },
};

// Slide up animation
export const slideUp = {
  animation: "slideUp 0.5s ease-out",
  "@keyframes slideUp": {
    from: {
      transform: "translateY(20px)",
      opacity: 0,
    },
    to: {
      transform: "translateY(0)",
      opacity: 1,
    },
  },
};

// Responsive utilities
export const breakpoints = {
  xs: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
};

export const mediaQuery = {
  up: (breakpoint: keyof typeof breakpoints) =>
    `@media (min-width: ${breakpoints[breakpoint]})`,
  down: (breakpoint: keyof typeof breakpoints) => {
    const breakpointValues = Object.values(breakpoints).map((bp) =>
      parseInt(bp)
    );
    const currentIndex = Object.keys(breakpoints).indexOf(breakpoint);
    const nextBreakpoint = breakpointValues[currentIndex];
    return `@media (max-width: ${nextBreakpoint - 1}px)`;
  },
  only: (breakpoint: keyof typeof breakpoints) => {
    const breakpointValues = Object.values(breakpoints).map((bp) =>
      parseInt(bp)
    );
    const currentIndex = Object.keys(breakpoints).indexOf(breakpoint);
    const currentBreakpoint = breakpointValues[currentIndex];
    const nextBreakpoint = breakpointValues[currentIndex + 1];

    if (nextBreakpoint) {
      return `@media (min-width: ${currentBreakpoint}px) and (max-width: ${nextBreakpoint - 1}px)`;
    }
    return `@media (min-width: ${currentBreakpoint}px)`;
  },
};

// Container utilities
export const container = {
  maxWidth: "1280px",
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: "1rem",
  paddingRight: "1rem",
  [mediaQuery.up("sm")]: {
    paddingLeft: "1.5rem",
    paddingRight: "1.5rem",
  },
  [mediaQuery.up("lg")]: {
    paddingLeft: "2rem",
    paddingRight: "2rem",
  },
};

// Flexbox utilities
export const flexCenter = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const flexBetween = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

export const flexStart = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
};

export const flexEnd = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
};

// Grid utilities
export const gridCenter = {
  display: "grid",
  placeItems: "center",
};

// Truncate text
export const truncate = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap" as const,
};

// Line clamp
export const lineClamp = (lines: number) => ({
  display: "-webkit-box",
  WebkitLineClamp: lines,
  WebkitBoxOrient: "vertical" as const,
  overflow: "hidden",
});

// Aspect ratio utility
export const aspectRatio = (ratio: string) => ({
  aspectRatio: ratio,
  width: "100%",
});

// Selection utilities
export const noSelect = {
  userSelect: "none" as const,
  WebkitUserSelect: "none" as const,
  MozUserSelect: "none" as const,
  msUserSelect: "none" as const,
};

export const selectAll = {
  userSelect: "all" as const,
  WebkitUserSelect: "all" as const,
  MozUserSelect: "all" as const,
  msUserSelect: "all" as const,
};
