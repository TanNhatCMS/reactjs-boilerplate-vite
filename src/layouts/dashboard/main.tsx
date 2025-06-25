import { useState, useEffect } from "react";
import { cn } from "../../utils/cn";
import { useSettingsContext } from "../../components/settings";
import { HEADER, NAV, SPACING } from "../config-layout";

// Responsive hook
const useResponsive = (
  query: "up" | "down",
  key: "sm" | "md" | "lg" | "xl"
) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280 };
    const mediaQuery = window.matchMedia(
      query === "up"
        ? `(min-width: ${breakpoints[key]}px)`
        : `(max-width: ${breakpoints[key] - 1}px)`
    );

    setMatches(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mediaQuery.addEventListener("change", handler);

    return () => mediaQuery.removeEventListener("change", handler);
  }, [query, key]);

  return matches;
};

interface MainProps {
  children: React.ReactNode;
}

export function Main({ children }: MainProps) {
  const settings = useSettingsContext();
  const lgUp = useResponsive("up", "lg");

  const isNavHorizontal = settings.themeLayout === "horizontal";
  const isNavMini = settings.themeLayout === "mini";
  const isNavVertical = !isNavHorizontal && !isNavMini;

  // Calculate main content styles
  const getMainStyles = () => {
    const baseStyles = {
      paddingTop: lgUp
        ? `${HEADER.H_DESKTOP + SPACING}px`
        : `${HEADER.H_MOBILE + SPACING}px`,
    } as React.CSSProperties;

    // Width calculation based on layout and responsive
    if (lgUp) {
      if (isNavVertical) {
        baseStyles.width = `calc(100% - ${NAV.W_VERTICAL}px)`;
        baseStyles.marginLeft = `${NAV.W_VERTICAL}px`;
      } else if (isNavMini) {
        baseStyles.width = `calc(100% - ${NAV.W_MINI}px)`;
        baseStyles.marginLeft = `${NAV.W_MINI}px`;
      } else if (isNavHorizontal) {
        baseStyles.width = "100%";
        baseStyles.paddingTop = lgUp
          ? `${HEADER.H_DESKTOP + 64 + SPACING}px`
          : `${HEADER.H_MOBILE + SPACING}px`;
      }
    } else {
      baseStyles.width = "100%";
    }

    return baseStyles;
  };

  const mainClasses = cn(
    "min-h-screen",
    "bg-white dark:bg-gray-950",
    settings.compactMode
      ? "px-3 py-4 sm:px-4 lg:px-6"
      : "px-4 py-6 sm:px-6 lg:px-8"
  );

  const containerClasses = cn(
    "mx-auto",
    settings.themeStretch ? "w-full" : "max-w-7xl",
    "space-y-6"
  );

  return (
    <main
      className={mainClasses}
      style={getMainStyles()}
      dir={settings.themeDirection}
    >
      <div className={containerClasses}>{children}</div>
    </main>
  );
}
