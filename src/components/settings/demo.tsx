import React from "react";
import {
  SettingsProvider,
  SettingsDrawer,
  SettingsTrigger,
  useSettingsContext,
  defaultSettings,
} from "./index";

// Demo component sử dụng settings
const SettingsDemo: React.FC = () => {
  const settings = useSettingsContext();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header với settings trigger */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Eyepax Settings Demo
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Demo hệ thống cài đặt với TailwindCSS
              </p>
            </div>

            {/* Settings trigger button */}
            <SettingsTrigger />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Current Settings Display */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Cài đặt hiện tại
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Chế độ:
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {settings.themeMode === "light"
                    ? "☀️ Sáng"
                    : settings.themeMode === "dark"
                      ? "🌙 Tối"
                      : "🌓 Tự động"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Màu sắc:
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {settings.themeColorPresets}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Bố cục:
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {settings.themeLayout}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Hướng:
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {settings.themeDirection === "ltr" ? "← LTR" : "RTL →"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Tương phản:
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {settings.themeContrast}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Cards */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Thao tác nhanh
            </h3>

            <div className="space-y-3">
              <button
                onClick={() =>
                  settings.onUpdate(
                    "themeMode",
                    settings.themeMode === "light" ? "dark" : "light"
                  )
                }
                className="w-full p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
              >
                Toggle {settings.themeMode === "light" ? "Dark" : "Light"} Mode
              </button>

              <button
                onClick={() =>
                  settings.onUpdate(
                    "themeLayout",
                    settings.themeLayout === "vertical"
                      ? "horizontal"
                      : settings.themeLayout === "horizontal"
                        ? "mini"
                        : "vertical"
                  )
                }
                className="w-full p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200"
              >
                Đổi Layout: {settings.themeLayout}
              </button>

              <button
                onClick={() =>
                  settings.onUpdate(
                    "themeDirection",
                    settings.themeDirection === "ltr" ? "rtl" : "ltr"
                  )
                }
                className="w-full p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-lg text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors duration-200"
              >
                Toggle Direction: {settings.themeDirection.toUpperCase()}
              </button>
            </div>
          </div>

          {/* Theme Preview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Preview Theme
            </h3>

            <div className="space-y-3">
              <div className="h-4 bg-blue-200 dark:bg-blue-700 rounded animate-pulse"></div>
              <div className="h-4 bg-green-200 dark:bg-green-700 rounded animate-pulse delay-75"></div>
              <div className="h-4 bg-purple-200 dark:bg-purple-700 rounded animate-pulse delay-150"></div>
              <div className="h-4 bg-yellow-200 dark:bg-yellow-700 rounded animate-pulse delay-300"></div>
            </div>

            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded text-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Giao diện {settings.themeMode} mode
                {settings.enableAnimations && " với hiệu ứng"}
                {settings.compactMode && " (compact)"}
                {settings.themeStretch && " (stretch)"}
              </span>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="mt-8 text-center">
          <button
            onClick={settings.onReset}
            disabled={!settings.canReset}
            className="px-6 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {settings.canReset ? "Reset về mặc định" : "Đã là cài đặt mặc định"}
          </button>
        </div>
      </main>

      {/* Settings Drawer */}
      <SettingsDrawer />
    </div>
  );
};

// Demo App với Provider
export const SettingsDemoApp: React.FC = () => {
  return (
    <SettingsProvider defaultSettings={defaultSettings}>
      <SettingsDemo />
    </SettingsProvider>
  );
};

export default SettingsDemoApp;
