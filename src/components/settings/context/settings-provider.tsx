import React, { useState, useEffect, useCallback, useMemo } from "react";
import { SettingsContext } from "./settings-context";
import type { SettingsValueProps, SettingsContextProps } from "../types";
import { defaultSettings } from "../types";

interface SettingsProviderProps {
  children: React.ReactNode;
  defaultSettings?: Partial<SettingsValueProps>;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({
  children,
  defaultSettings: customDefaults,
}) => {
  // State quản lý settings
  const [settings, setSettings] = useState<SettingsValueProps>({
    ...defaultSettings,
    ...customDefaults,
  });

  // State quản lý drawer
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings từ localStorage khi component mount
  useEffect(() => {
    const loadSettings = () => {
      try {
        const stored = localStorage.getItem("eyepax-settings");
        if (stored) {
          const parsedSettings = JSON.parse(stored);
          setSettings((prev) => ({
            ...prev,
            ...parsedSettings,
          }));
        }
      } catch (error) {
        console.warn("Không thể load settings từ localStorage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, []);

  // Save settings vào localStorage khi settings thay đổi
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem("eyepax-settings", JSON.stringify(settings));
      } catch (error) {
        console.warn("Không thể lưu settings vào localStorage:", error);
      }
    }
  }, [settings, isLoading]);

  // Update một setting cụ thể
  const onUpdate = useCallback((name: keyof SettingsValueProps, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  // Reset về settings mặc định
  const onReset = useCallback(() => {
    const resetSettings = {
      ...defaultSettings,
      ...customDefaults,
    };
    setSettings(resetSettings);
    localStorage.removeItem("eyepax-settings");
  }, [customDefaults]);

  // Thay đổi direction theo ngôn ngữ
  const onChangeDirectionByLang = useCallback(
    (lang: string) => {
      const rtlLanguages = ["ar", "he", "fa", "ur"];
      const newDirection = rtlLanguages.includes(lang) ? "rtl" : "ltr";
      onUpdate("themeDirection", newDirection);
    },
    [onUpdate]
  );

  // Toggle drawer
  const onToggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  // Close drawer
  const onClose = useCallback(() => {
    setOpen(false);
  }, []);

  // Kiểm tra có thể reset không
  const canReset = useMemo(() => {
    const defaultSettingsWithCustom = {
      ...defaultSettings,
      ...customDefaults,
    };

    return (
      JSON.stringify(settings) !== JSON.stringify(defaultSettingsWithCustom)
    );
  }, [settings, customDefaults]);

  // Fullscreen API handlers
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFullscreen = !!document.fullscreenElement;
      if (settings.fullscreen !== isFullscreen) {
        onUpdate("fullscreen", isFullscreen);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [settings.fullscreen, onUpdate]);

  // Enter/exit fullscreen
  useEffect(() => {
    if (settings.fullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(console.warn);
    } else if (!settings.fullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(console.warn);
    }
  }, [settings.fullscreen]);

  // Apply CSS custom properties
  useEffect(() => {
    const root = document.documentElement;

    // Theme mode - áp dụng dark class
    if (settings.themeMode === "dark") {
      root.classList.add("dark");
    } else if (settings.themeMode === "light") {
      root.classList.remove("dark");
    } else if (settings.themeMode === "auto") {
      // Auto mode - theo system preference
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", isDark);
    }

    // Direction
    root.setAttribute("dir", settings.themeDirection);

    // CSS variables
    root.style.setProperty("--border-radius", `${settings.borderRadius}px`);
    root.style.setProperty("--font-family", settings.fontFamily);

    // Compact mode
    root.classList.toggle("compact", settings.compactMode);

    // Stretch mode
    root.classList.toggle("stretch", settings.themeStretch);

    // Animations
    root.classList.toggle("no-animations", !settings.enableAnimations);
  }, [settings]);

  // Context value được memoize để tránh re-render không cần thiết
  const contextValue = useMemo<SettingsContextProps>(
    () => ({
      ...settings,
      onUpdate,
      onReset,
      onChangeDirectionByLang,
      open,
      onToggle,
      onClose,
      canReset,
      isLoading,
    }),
    [
      settings,
      onUpdate,
      onReset,
      onChangeDirectionByLang,
      open,
      onToggle,
      onClose,
      canReset,
      isLoading,
    ]
  );

  return (
    <SettingsContext.Provider value={contextValue}>
      {children}
    </SettingsContext.Provider>
  );
};
