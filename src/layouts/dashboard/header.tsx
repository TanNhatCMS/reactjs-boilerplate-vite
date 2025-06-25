import { useState, useRef, useEffect } from "react";
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { useTheme } from "../../theme";
import { useSettingsContext, SettingsTrigger } from "../../components/settings";
import { HEADER, NAV } from "../config-layout";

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

interface HeaderProps {
  onOpenNav: () => void;
}

export function Header({ onOpenNav }: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const { toggleMode, theme } = useTheme();
  const settings = useSettingsContext();
  const lgUp = useResponsive("up", "lg");

  const isNavHorizontal = settings.themeLayout === "horizontal";
  const isNavMini = settings.themeLayout === "mini";
  const isNavVertical = !isNavHorizontal && !isNavMini;

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsNotificationOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Header styles with adaptive width
  const getHeaderStyles = () => {
    const baseStyles = {
      height: lgUp ? HEADER.H_DESKTOP : HEADER.H_MOBILE,
    } as React.CSSProperties;

    // Adaptive width calculation
    if (lgUp) {
      if (isNavVertical) {
        baseStyles.width = `calc(100% - ${NAV.W_VERTICAL + 1}px)`;
        baseStyles.marginLeft = `${NAV.W_VERTICAL}px`;
      } else if (isNavMini) {
        baseStyles.width = `calc(100% - ${NAV.W_MINI + 1}px)`;
        baseStyles.marginLeft = `${NAV.W_MINI}px`;
      } else if (isNavHorizontal) {
        baseStyles.width = "100%";
      }
    } else {
      baseStyles.width = "100%";
    }

    return baseStyles;
  };

  const getThemeIcon = () => {
    switch (theme.mode) {
      case "light":
        return Sun;
      case "dark":
        return Moon;
      case "auto":
        return Monitor;
      default:
        return Sun;
    }
  };

  const ThemeIcon = getThemeIcon();
  const headerClasses = cn(
    "fixed top-0 z-40 flex items-center justify-between",
    "bg-white dark:bg-gray-900",
    "border-b border-gray-200 dark:border-gray-800",
    settings.compactMode ? "px-3 sm:px-4 lg:px-6" : "px-4 sm:px-6 lg:px-8"
  );

  const compactSpacing = settings.compactMode
    ? "gap-x-2"
    : "gap-x-4 sm:gap-x-6";

  return (
    <header
      className={cn(headerClasses, compactSpacing)}
      style={getHeaderStyles()}
      dir={settings.themeDirection}
    >
      {/* Mobile menu button */}
      <button
        type="button"
        className={cn(
          "rounded-lg p-2 lg:hidden",
          "text-gray-700 dark:text-gray-300",
          "hover:bg-gray-100 dark:hover:bg-gray-800",
          "transition-colors duration-200"
        )}
        onClick={onOpenNav}
      >
        <span className="sr-only">Mở navigation</span>
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Logo - only show on horizontal layout */}
      {isNavHorizontal && (
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 dark:bg-white">
            <span className="text-white dark:text-gray-900 font-bold text-sm">
              E
            </span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
              EyePax
            </h1>
          </div>
        </div>
      )}

      {/* Search */}
      <form className={cn("relative flex flex-1", "max-w-lg")}>
        <label htmlFor="search-field" className="sr-only">
          Tìm kiếm
        </label>
        <div className="relative w-full">
          <Search
            className={cn(
              "pointer-events-none absolute inset-y-0 left-3 h-4 w-4 my-auto",
              "text-gray-400 dark:text-gray-500"
            )}
          />
          <input
            id="search-field"
            className={cn(
              "block h-9 w-full border-0 py-0 pl-10 pr-4 text-sm",
              "bg-white dark:bg-gray-800",
              "text-gray-900 dark:text-gray-100",
              "placeholder:text-gray-400 dark:placeholder:text-gray-500",
              "rounded-lg",
              "focus:ring-1 focus:ring-gray-300 dark:focus:ring-gray-600",
              "focus:bg-white dark:focus:bg-gray-700"
            )}
            placeholder="Tìm kiếm..."
            type="search"
          />
        </div>
      </form>

      {/* Actions */}
      <div className="flex items-center space-x-2">
        {/* Theme toggle */}
        <button
          onClick={toggleMode}
          className={cn(
            "rounded-lg p-2",
            "text-gray-700 dark:text-gray-300",
            "hover:bg-gray-100 dark:hover:bg-gray-800",
            "transition-colors duration-200"
          )}
        >
          <ThemeIcon className="h-4 w-4" />
        </button>

        {/* Settings */}
        <SettingsTrigger />

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button
            type="button"
            className={cn(
              "rounded-lg p-2",
              "text-gray-700 dark:text-gray-300",
              "hover:bg-gray-100 dark:hover:bg-gray-800",
              "transition-colors duration-200"
            )}
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
          >
            <span className="sr-only">Thông báo</span>
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary-500"></span>
          </button>

          {/* Notifications dropdown */}
          {isNotificationOpen && (
            <div className="absolute right-0 z-50 mt-2 w-80 origin-top-right rounded-lg bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5">
              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Thông báo
                </h3>
                <div className="mt-3 space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">
                        Đơn hàng mới đã được tạo
                      </p>
                      <p className="text-xs text-gray-500">5 phút trước</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            className={cn(
              "flex items-center space-x-2 rounded-lg p-1",
              "hover:bg-gray-100 dark:hover:bg-gray-800",
              "transition-colors duration-200"
            )}
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <img
              className="h-7 w-7 rounded-full"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
              alt=""
            />
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </button>

          {/* Profile dropdown menu */}
          {isProfileOpen && (
            <>
              <div className="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-lg bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5">
                <div className="p-2">
                  <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Hồ sơ của bạn
                  </a>
                  <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Cài đặt
                  </a>
                  <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Đăng xuất
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
