import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { cn } from "../../utils/cn";
import { useSettingsContext } from "../../components/settings";
import { useNavData, type NavItem } from "./config-navigation";
import { NAV } from "../config-layout";

interface NavSectionMiniProps {
  data: NavItem[];
  pathname: string;
}

function NavSectionMini({ data, pathname }: NavSectionMiniProps) {
  const settings = useSettingsContext();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const isActive = (item: NavItem): boolean => {
    if (item.children) {
      return item.children.some((child) => isActive(child));
    }
    return pathname === item.path || pathname.startsWith(item.path + "/");
  };

  return (
    <div className="space-y-2">
      {data.map((item) => {
        const active = isActive(item);
        const IconComponent = item.icon;

        return (
          <div key={item.path} className="relative">
            <Link
              to={item.path}
              className={cn(
                "group relative flex h-12 w-12 items-center justify-center rounded-xl",
                active
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-700 dark:hover:text-gray-300",
                settings.enableAnimations &&
                  "transition-all duration-200 hover:scale-110"
              )}
              style={{ borderRadius: `${settings.borderRadius}px` }}
              onMouseEnter={() => setHoveredItem(item.path)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <IconComponent className="h-5 w-5" />

              {/* Badge for labels */}
              {item.label && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white">
                  {item.label}
                </span>
              )}

              {/* Active indicator */}
              {active && (
                <div className="absolute -right-1 top-1/2 h-6 w-1 -translate-y-1/2 rounded-l-full bg-indigo-600 dark:bg-indigo-400"></div>
              )}
            </Link>

            {/* Tooltip */}
            {hoveredItem === item.path && (
              <div
                className={cn(
                  "absolute left-16 top-1/2 z-50 -translate-y-1/2 transform",
                  "rounded-lg bg-gray-900 dark:bg-gray-100 px-3 py-2 text-sm font-medium text-white dark:text-gray-900",
                  "shadow-lg backdrop-blur-sm",
                  "before:absolute before:-left-1 before:top-1/2 before:h-2 before:w-2 before:-translate-y-1/2 before:rotate-45 before:bg-gray-900 dark:before:bg-gray-100",
                  settings.enableAnimations &&
                    "animate-in slide-in-from-left-2 duration-200"
                )}
              >
                {item.title}
                {item.caption && (
                  <div className="text-xs text-gray-400 dark:text-gray-600 mt-1">
                    {item.caption}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function NavMini() {
  const settings = useSettingsContext();
  const navData = useNavData();
  const location = useLocation();

  return (
    <nav
      className={cn(
        "fixed left-0 top-0 z-30 flex h-full flex-col",
        "bg-white dark:bg-gray-900 shadow-xl border-r border-gray-200 dark:border-gray-700",
        settings.enableAnimations && "transition-all duration-300"
      )}
      style={{
        width: NAV.W_MINI,
        borderRadius: `${settings.borderRadius}px`,
      }}
      dir={settings.themeDirection}
    >
      <div className="flex h-full flex-col">
        {/* Compact Logo */}
        <div className="flex h-20 shrink-0 items-center justify-center border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 blur opacity-75"></div>
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg">
              <Sparkles className="h-5 w-5 text-white animate-pulse" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 space-y-8 p-4">
          {navData.map((section) => (
            <div key={section.subheader}>
              {/* Section indicator dot */}
              <div className="mb-4 flex justify-center">
                <div className="h-1 w-6 rounded-full bg-gray-300 dark:bg-gray-600"></div>
              </div>

              <NavSectionMini
                data={section.items.slice(0, 6)} // Limit items in mini mode
                pathname={location.pathname}
              />
            </div>
          ))}
        </div>

        {/* Bottom compact indicator */}
        <div className="p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600/10 to-purple-600/10 border-2 border-dashed border-indigo-300 dark:border-indigo-700">
            <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></div>
          </div>
        </div>
      </div>
    </nav>
  );
}
