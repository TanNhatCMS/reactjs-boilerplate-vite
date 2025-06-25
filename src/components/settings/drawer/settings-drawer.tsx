import React from "react";
import { cn } from "../../../utils/cn";
import { useSettingsContext } from "../context";
import {
  ThemeModeOptions,
  ThemeDirectionOptions,
  ThemeContrastOptions,
  AdvancedOptions,
} from "./theme-options";
import { LayoutOptions } from "./layout-options";
import { ColorPresetsOptions } from "./color-presets";

const SettingsIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const ResetIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0V9a8 8 0 1115.356 2M15 15v5h-.582M3.644 13A8.001 8.001 0 0019.418 15m0 0v-5a8 8 0 00-15.356-2"
    />
  </svg>
);

export const SettingsDrawer: React.FC = () => {
  const { open, onClose, canReset, onReset, isLoading } = useSettingsContext();

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-80 bg-white dark:bg-gray-900 shadow-2xl z-50",
          "transform transition-transform duration-300 ease-in-out",
          "border-l border-gray-200 dark:border-gray-700",
          {
            "translate-x-0": open,
            "translate-x-full": !open,
          }
        )}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                <SettingsIcon />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Cài đặt
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Tùy chỉnh giao diện
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Reset button */}
              <button
                type="button"
                onClick={onReset}
                disabled={!canReset || isLoading}
                className={cn(
                  "p-2 rounded-lg transition-all duration-200",
                  "border border-gray-300 dark:border-gray-600",
                  {
                    "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300":
                      canReset && !isLoading,
                    "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed":
                      !canReset || isLoading,
                  }
                )}
                title="Khôi phục cài đặt mặc định"
              >
                <ResetIcon />
              </button>

              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg transition-colors duration-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="p-4 space-y-6">
              {/* Theme Mode */}
              <ThemeModeOptions />

              {/* Color Presets */}
              <ColorPresetsOptions />

              {/* Layout Options */}
              <LayoutOptions />

              {/* Theme Direction */}
              <ThemeDirectionOptions />

              {/* Theme Contrast */}
              <ThemeContrastOptions />

              {/* Advanced Options */}
              <AdvancedOptions />

              {/* Footer info */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Eyepax Settings v1.0
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">
                    Cài đặt được lưu tự động
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// Settings Trigger Button (có thể sử dụng riêng)
export const SettingsTrigger: React.FC<{
  className?: string;
}> = ({ className }) => {
  const { onToggle } = useSettingsContext();

  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "p-2 rounded-lg transition-all duration-200",
        "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700",
        "border border-gray-300 dark:border-gray-600",
        "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100",
        "shadow-sm hover:shadow-md",
        className
      )}
      title="Mở cài đặt"
    >
      <SettingsIcon />
    </button>
  );
};
