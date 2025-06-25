import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";
import { useSettingsContext } from "../../components/settings";
import { useNavData, type NavItem } from "./config-navigation";
import { NAV } from "../config-layout";

interface NavVerticalProps {
  openNav: boolean;
  onCloseNav: () => void;
  isMobile?: boolean;
}

interface NavSectionProps {
  data: NavItem[];
  pathname: string;
  onCloseNav?: () => void;
}

function NavSection({ data, pathname, onCloseNav }: NavSectionProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (path: string) => {
    setExpandedItems((prev) =>
      prev.includes(path)
        ? prev.filter((item) => item !== path)
        : [...prev, path]
    );
  };

  const isActive = (item: NavItem): boolean => {
    if (item.children) {
      return item.children.some((child) => isActive(child));
    }
    return pathname === item.path || pathname.startsWith(item.path + "/");
  };

  return (
    <div className="space-y-1">
      {data.map((item) => {
        const active = isActive(item);
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedItems.includes(item.path);
        const IconComponent = item.icon;

        if (hasChildren) {
          return (
            <div key={item.path}>
              <button
                onClick={() => toggleExpanded(item.path)}
                className={cn(
                  "group flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium",
                  active
                    ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50",
                  "transition-colors duration-200"
                )}
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span>{item.title}</span>
                </div>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-gray-400 transition-transform duration-200",
                    isExpanded && "rotate-180"
                  )}
                />
              </button>

              {/* Children */}
              <div
                className={cn(
                  "overflow-hidden transition-all duration-200",
                  isExpanded ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"
                )}
              >
                <div className="ml-7 space-y-1">
                  {item.children?.map((child) => {
                    const childActive = isActive(child);
                    const ChildIcon = child.icon;

                    return (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={onCloseNav}
                        className={cn(
                          "flex items-center space-x-2 rounded-lg px-3 py-2 text-sm",
                          childActive
                            ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200",
                          "transition-colors duration-200"
                        )}
                      >
                        <ChildIcon className="h-4 w-4" />
                        <span>{child.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        }

        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onCloseNav}
            className={cn(
              "group flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium",
              active
                ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50",
              "transition-colors duration-200"
            )}
          >
            <IconComponent className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span>{item.title}</span>
            {item.label && (
              <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
                {item.label}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function NavVertical({
  openNav,
  onCloseNav,
  isMobile,
}: NavVerticalProps) {
  const settings = useSettingsContext();
  const navData = useNavData();
  const location = useLocation();

  // Desktop nav (fixed sidebar)
  if (!isMobile) {
    return (
      <nav
        className={cn(
          "fixed left-0 top-0 z-30 flex h-full flex-col",
          "bg-white dark:bg-gray-900",
          "border-r border-gray-200 dark:border-gray-800"
        )}
        style={{ width: NAV.W_VERTICAL }}
        dir={settings.themeDirection}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex items-center justify-center py-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 dark:bg-white">
                <span className="text-white dark:text-gray-900 font-bold text-sm">
                  E
                </span>
              </div>
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                EyePax
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="space-y-8">
              {navData.map((section) => (
                <div key={section.subheader}>
                  <h2 className="mb-3 px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {section.subheader}
                  </h2>
                  <NavSection
                    data={section.items}
                    pathname={location.pathname}
                    onCloseNav={onCloseNav}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Mobile nav (overlay)
  return (
    <>
      {/* Backdrop */}
      {openNav && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-25 lg:hidden"
          onClick={onCloseNav}
        />
      )}

      {/* Mobile navigation */}
      <nav
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col lg:hidden",
          "bg-white dark:bg-gray-900",
          "transform transition-transform duration-300 ease-in-out",
          openNav ? "translate-x-0" : "-translate-x-full"
        )}
        dir={settings.themeDirection}
      >
        <div className="flex h-full flex-col">
          {/* Mobile header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 dark:bg-white">
                <span className="text-white dark:text-gray-900 font-bold text-sm">
                  E
                </span>
              </div>
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                EyePax
              </span>
            </div>
            <button
              type="button"
              className="rounded-lg p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              onClick={onCloseNav}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="space-y-8">
              {navData.map((section) => (
                <div key={section.subheader}>
                  <h2 className="mb-3 px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {section.subheader}
                  </h2>
                  <NavSection
                    data={section.items}
                    pathname={location.pathname}
                    onCloseNav={onCloseNav}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
