import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../utils/cn";
import { useSettingsContext } from "../../components/settings";
import { useNavData, type NavItem } from "./config-navigation";
import { HEADER } from "../config-layout";

interface NavSectionHorizontalProps {
  data: NavItem[];
  pathname: string;
}

function NavSectionHorizontal({ data, pathname }: NavSectionHorizontalProps) {
  const settings = useSettingsContext();

  const isActive = (item: NavItem): boolean => {
    if (item.children) {
      return item.children.some((child) => isActive(child));
    }
    return pathname === item.path || pathname.startsWith(item.path + "/");
  };

  return (
    <div className="flex items-center space-x-1">
      {data.map((item) => {
        const active = isActive(item);
        const IconComponent = item.icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "group relative flex items-center space-x-2 rounded-xl px-4 py-3 text-sm font-medium",
              active
                ? "bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-100",
              settings.enableAnimations &&
                "transition-all duration-200 hover:scale-105",
              settings.compactMode ? "px-3 py-2" : "px-4 py-3"
            )}
            style={{ borderRadius: `${settings.borderRadius}px` }}
          >
            {/* Icon */}
            <div
              className={cn(
                "flex items-center justify-center rounded-lg",
                settings.compactMode ? "h-6 w-6" : "h-8 w-8",
                active
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-gray-600"
              )}
            >
              <IconComponent
                className={cn(settings.compactMode ? "h-3 w-3" : "h-4 w-4")}
              />
            </div>

            {/* Title */}
            <span
              className={cn(
                "font-semibold whitespace-nowrap",
                settings.compactMode ? "text-xs" : "text-sm"
              )}
            >
              {item.title}
            </span>

            {/* Label */}
            {item.label && (
              <span className="rounded-full bg-red-500 px-2 py-1 text-xs text-white">
                {item.label}
              </span>
            )}

            {/* Active indicator */}
            {active && (
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 w-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export const NavHorizontal = React.memo(() => {
  const settings = useSettingsContext();
  const navData = useNavData();
  const location = useLocation();

  return (
    <nav
      className={cn(
        "fixed left-0 z-30 w-full",
        "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md",
        "border-b border-gray-200/50 dark:border-gray-700/50",
        "shadow-lg shadow-gray-900/5 dark:shadow-black/20",
        settings.enableAnimations && "transition-all duration-300"
      )}
      style={{
        top: `${HEADER.H_DESKTOP_OFFSET}px`,
        backdropFilter: "blur(12px)",
        borderRadius: `${settings.borderRadius}px`,
      }}
      dir={settings.themeDirection}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-center overflow-x-auto",
          settings.compactMode ? "py-2" : "py-3",
          settings.themeStretch
            ? "max-w-none px-4"
            : "max-w-7xl px-4 sm:px-6 lg:px-8"
        )}
      >
        <div className="flex items-center space-x-8">
          {navData.map((section) => (
            <div key={section.subheader} className="flex items-center">
              {/* Section divider */}
              {section.subheader !== navData[0].subheader && (
                <div className="mx-4 h-6 w-px bg-gray-200 dark:bg-gray-700"></div>
              )}

              {/* Section label - only show if not compact */}
              {!settings.compactMode && (
                <div className="mr-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {section.subheader}
                  </span>
                </div>
              )}

              {/* Navigation items */}
              <NavSectionHorizontal
                data={section.items.slice(0, settings.compactMode ? 4 : 6)} // Limit items in horizontal mode
                pathname={location.pathname}
              />
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
});
