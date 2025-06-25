import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSettingsContext } from "../../components/settings";
import { Header } from "./header";
import { Main } from "./main";
import { NavVertical } from "./nav-vertical";
import { NavHorizontal } from "./nav-horizontal";
import { NavMini } from "./nav-mini";

// Responsive hook mock - replace with actual implementation
const useResponsive = (
  query: "up" | "down",
  key: "sm" | "md" | "lg" | "xl"
) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const breakpoints = {
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    };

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

// Boolean hook for managing state
const useBoolean = (defaultValue = false) => {
  const [value, setValue] = useState(defaultValue);

  return {
    value,
    onTrue: () => setValue(true),
    onFalse: () => setValue(false),
    onToggle: () => setValue(!value),
    setValue,
  };
};

interface Props {
  children: React.ReactNode;
}

function DashboardLayout({ children }: Props) {
  const settings = useSettingsContext();
  const lgUp = useResponsive("up", "lg");
  const nav = useBoolean();
  const location = useLocation();

  const isHorizontal = settings.themeLayout === "horizontal";
  const isMini = settings.themeLayout === "mini";

  // Close mobile nav when route changes
  useEffect(() => {
    if (nav.value) {
      nav.onFalse();
    }
  }, [location.pathname, nav]);

  // Render horizontal layout
  if (isHorizontal) {
    return (
      <>
        <Header onOpenNav={nav.onTrue} />
        <NavHorizontal />
        <Main>{children}</Main>
      </>
    );
  }

  // Render mini layout
  if (isMini) {
    return (
      <>
        <Header onOpenNav={nav.onTrue} />
        <NavMini />
        <Main>{children}</Main>
      </>
    );
  }

  // Render vertical layout (default)
  return (
    <>
      <Header onOpenNav={nav.onTrue} />

      {lgUp ? (
        <NavVertical openNav={nav.value} onCloseNav={nav.onFalse} />
      ) : (
        <NavVertical
          openNav={nav.value}
          onCloseNav={nav.onFalse}
          isMobile={true}
        />
      )}

      <Main>{children}</Main>
    </>
  );
}

export default DashboardLayout;
