import React from "react";
import { cn } from "../../../utils/cn";
import { BaseOption } from "./base-option";
import { useSettingsContext } from "../context";
import type { ThemeLayout } from "../types";

interface LayoutPreviewProps {
  layout: ThemeLayout;
  isActive: boolean;
  onClick: () => void;
}

const LayoutPreview: React.FC<LayoutPreviewProps> = ({
  layout,
  isActive,
  onClick,
}) => {
  const getLayoutName = (layout: ThemeLayout) => {
    switch (layout) {
      case "vertical":
        return "Dọc";
      case "horizontal":
        return "Ngang";
      case "mini":
        return "Thu gọn";
      default:
        return layout;
    }
  };

  const renderLayoutPreview = () => {
    const baseClasses = "bg-gray-300 dark:bg-gray-600 rounded-sm";

    switch (layout) {
      case "vertical":
        return (
          <div className="w-16 h-12 bg-gray-100 dark:bg-gray-700 rounded border flex">
            {/* Sidebar */}
            <div className={cn(baseClasses, "w-4 h-full rounded-r-none")} />
            {/* Main content */}
            <div className="flex-1 p-1">
              <div className={cn(baseClasses, "w-full h-2 mb-1")} />
              <div className={cn(baseClasses, "w-3/4 h-2")} />
            </div>
          </div>
        );

      case "horizontal":
        return (
          <div className="w-16 h-12 bg-gray-100 dark:bg-gray-700 rounded border flex flex-col">
            {/* Top nav */}
            <div className={cn(baseClasses, "w-full h-3 rounded-b-none")} />
            {/* Main content */}
            <div className="flex-1 p-1">
              <div className={cn(baseClasses, "w-full h-2 mb-1")} />
              <div className={cn(baseClasses, "w-3/4 h-2")} />
            </div>
          </div>
        );

      case "mini":
        return (
          <div className="w-16 h-12 bg-gray-100 dark:bg-gray-700 rounded border flex">
            {/* Mini sidebar */}
            <div className={cn(baseClasses, "w-2 h-full rounded-r-none")} />
            {/* Main content */}
            <div className="flex-1 p-1">
              <div className={cn(baseClasses, "w-full h-2 mb-1")} />
              <div className={cn(baseClasses, "w-3/4 h-2")} />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex flex-col items-center p-4 rounded-lg transition-all duration-200",
        "border-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700",
        {
          "border-gray-200 dark:border-gray-600": !isActive,
          "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/20":
            isActive,
        }
      )}
    >
      {/* Layout preview */}
      <div className="relative mb-3">
        {renderLayoutPreview()}

        {/* Active indicator */}
        {isActive && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
            <svg
              className="w-2.5 h-2.5 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Layout name */}
      <span
        className={cn(
          "text-xs font-medium text-center transition-colors duration-200",
          isActive
            ? "text-blue-900 dark:text-blue-100"
            : "text-gray-600 dark:text-gray-400"
        )}
      >
        {getLayoutName(layout)}
      </span>

      {/* Hover effect */}
      <div
        className={cn(
          "absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200",
          "bg-gradient-to-br from-white/50 to-transparent dark:from-white/10"
        )}
      />
    </button>
  );
};

export const LayoutOptions: React.FC = () => {
  const { themeLayout, onUpdate } = useSettingsContext();

  const layouts: ThemeLayout[] = ["vertical", "horizontal", "mini"];

  return (
    <BaseOption title="Bố cục" description="Chọn kiểu bố trí giao diện">
      <div className="grid grid-cols-3 gap-3">
        {layouts.map((layout) => (
          <LayoutPreview
            key={layout}
            layout={layout}
            isActive={themeLayout === layout}
            onClick={() => onUpdate("themeLayout", layout)}
          />
        ))}
      </div>

      {/* Description for current layout */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {themeLayout === "vertical" &&
            "Sidebar dọc bên trái với navigation đầy đủ"}
          {themeLayout === "horizontal" && "Navigation ngang trên đầu trang"}
          {themeLayout === "mini" && "Sidebar thu gọn chỉ hiển thị icons"}
        </div>
      </div>
    </BaseOption>
  );
};
