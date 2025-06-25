import React, { createContext, useContext, useEffect, useState } from "react";
import { useSettingsContext } from "../components/settings";
import { colorPresets } from "./options/presets";

// Theme types
export type ThemeMode = "light" | "dark" | "auto";
export type ColorPreset = keyof typeof colorPresets;

export interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  primaryColor: string;
  colorPreset: ColorPreset;
  theme: {
    mode: ThemeMode;
    primary: string;
    colors: (typeof colorPresets)[ColorPreset];
  };
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
  setPrimaryColor: (preset: ColorPreset) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const settings = useSettingsContext();
  const [isDark, setIsDark] = useState(false);

  // Get current theme mode and color preset from settings
  const currentMode = settings?.themeMode || "light";
  const currentColorPreset = settings?.themeColorPresets || "default";
  const currentColors = colorPresets[currentColorPreset];

  // Handle theme mode changes and dark class application
  useEffect(() => {
    const updateTheme = () => {
      let shouldBeDark = false;

      if (currentMode === "dark") {
        shouldBeDark = true;
      } else if (currentMode === "light") {
        shouldBeDark = false;
      } else if (currentMode === "auto") {
        shouldBeDark = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
      }

      setIsDark(shouldBeDark);

      // Update document class - đồng bộ với settings provider
      const root = document.documentElement;
      if (shouldBeDark) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }

      // Update unified CSS custom properties for primary color
      const primaryColor = currentColors.primary;
      root.style.setProperty("--primary-color", primaryColor);

      // Generate comprehensive color palette
      const colorShades = generateColorShades(primaryColor);
      colorShades.forEach((shade, index) => {
        const shadeNumbers = [
          50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
        ];
        root.style.setProperty(`--primary-${shadeNumbers[index]}`, shade);
      });

      // Create CSS color variations for compatibility
      const rgb = hexToRgb(primaryColor);
      if (rgb) {
        root.style.setProperty("--primary-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);

        // Update Tailwind CSS variables to use our primary color
        root.style.setProperty("--primary", `${rgb.r} ${rgb.g} ${rgb.b}`);
        root.style.setProperty("--ring", `${rgb.r} ${rgb.g} ${rgb.b}`);
      }
    };

    updateTheme();

    // Listen for system theme changes when in auto mode
    if (currentMode === "auto") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => updateTheme();
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [currentMode, currentColors.primary]);

  const toggleMode = () => {
    const modes: ThemeMode[] = ["light", "dark", "auto"];
    const currentIndex = modes.indexOf(currentMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setMode(nextMode);
  };

  const setMode = (newMode: ThemeMode) => {
    if (settings?.onUpdate) {
      settings.onUpdate("themeMode", newMode);
    }
  };

  const setPrimaryColor = (preset: ColorPreset) => {
    if (settings?.onUpdate) {
      settings.onUpdate("themeColorPresets", preset);
    }
  };

  const value: ThemeContextValue = {
    mode: currentMode,
    isDark,
    primaryColor: currentColors.primary,
    colorPreset: currentColorPreset,
    theme: {
      mode: currentMode,
      primary: currentColors.primary,
      colors: currentColors,
    },
    toggleMode,
    setMode,
    setPrimaryColor,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

// Export theme utilities cho dễ sử dụng
export { themeUtils, buildThemeClasses, themeConditional } from "./theme-utils";
export { colorPresets } from "./options/presets";
export { palette } from "./palette";

// Helper functions
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

// Generate complete color palette from a base color
function generateColorShades(baseColor: string): string[] {
  const rgb = hexToRgb(baseColor);
  if (!rgb) return [baseColor];

  const { r, g, b } = rgb;
  const hsl = rgbToHsl(r, g, b);

  // Generate shades from 50 to 950
  const shades = [
    hslToHex(hsl.h, Math.max(0, hsl.s - 20), Math.min(100, hsl.l + 45)), // 50
    hslToHex(hsl.h, Math.max(0, hsl.s - 10), Math.min(100, hsl.l + 35)), // 100
    hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 25)), // 200
    hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 15)), // 300
    hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 5)), // 400
    baseColor, // 500 - base color
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 10)), // 600
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 20)), // 700
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 30)), // 800
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 40)), // 900
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 50)), // 950
  ];

  return shades;
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h: number, s: number, l: number): string {
  h /= 360;
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (0 <= h && h < 1 / 6) {
    r = c;
    g = x;
    b = 0;
  } else if (1 / 6 <= h && h < 2 / 6) {
    r = x;
    g = c;
    b = 0;
  } else if (2 / 6 <= h && h < 3 / 6) {
    r = 0;
    g = c;
    b = x;
  } else if (3 / 6 <= h && h < 4 / 6) {
    r = 0;
    g = x;
    b = c;
  } else if (4 / 6 <= h && h < 5 / 6) {
    r = x;
    g = 0;
    b = c;
  } else if (5 / 6 <= h && h < 1) {
    r = c;
    g = 0;
    b = x;
  }

  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  return `#${r.toString(16).padStart(2, "0")}${g
    .toString(16)
    .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
