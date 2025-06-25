// Settings types định nghĩa cho theme system

export type ThemeMode = "light" | "dark" | "auto";
export type ThemeDirection = "ltr" | "rtl";
export type ThemeContrast = "normal" | "high" | "low";
export type ThemeLayout = "vertical" | "horizontal" | "mini";
export type ColorPreset =
  | "default"
  | "emerald"
  | "violet"
  | "rose"
  | "amber"
  | "cyan";

// Giá trị settings chính
export interface SettingsValueProps {
  // Theme mode và appearance
  themeMode: ThemeMode;
  themeDirection: ThemeDirection;
  themeContrast: ThemeContrast;

  // Layout options
  themeLayout: ThemeLayout;
  themeStretch: boolean;

  // Colors và styling
  themeColorPresets: ColorPreset;
  borderRadius: number;
  fontFamily: string;

  // Advanced options
  fullscreen: boolean;
  compactMode: boolean;
  enableAnimations: boolean;
}

// Context props với các method điều khiển
export interface SettingsContextProps extends SettingsValueProps {
  // Core actions
  onUpdate: (name: keyof SettingsValueProps, value: any) => void;
  onReset: () => void;

  // Language và direction
  onChangeDirectionByLang: (lang: string) => void;

  // Drawer state
  open: boolean;
  onToggle: () => void;
  onClose: () => void;

  // Utils
  canReset: boolean;
  isLoading: boolean;
}

// Settings drawer props
export interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

// Base option component props
export interface BaseOptionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

// Option item props
export interface OptionItemProps {
  label: string;
  value: string | boolean;
  isActive: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  preview?: React.ReactNode;
  disabled?: boolean;
}

// Color preset option
export interface ColorPresetProps {
  color: string;
  name: string;
  isActive: boolean;
  onClick: () => void;
}

// Layout preview props
export interface LayoutPreviewProps {
  layout: ThemeLayout;
  isActive: boolean;
  onClick: () => void;
}

// Default settings
export const defaultSettings: SettingsValueProps = {
  themeMode: "light",
  themeDirection: "ltr",
  themeContrast: "normal",
  themeLayout: "vertical",
  themeStretch: false,
  themeColorPresets: "default",
  borderRadius: 8,
  fontFamily: "Inter",
  fullscreen: false,
  compactMode: false,
  enableAnimations: true,
};

// Local storage key
export const SETTINGS_STORAGE_KEY = "eyepax-settings";
