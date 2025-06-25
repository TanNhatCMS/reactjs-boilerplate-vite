// Dark mode options và utilities cho theme system

export const darkModeOptions = {
  light: {
    name: "Sáng",
    value: "light",
    description: "Chế độ sáng cho ban ngày hoặc môi trường tối",
    icon: "☀️",
    className: "light",
    mediaQuery: "(prefers-color-scheme: light)",
  },

  dark: {
    name: "Tối",
    value: "dark",
    description: "Chế độ tối dễ chịu cho ban đêm hoặc làm việc lâu",
    icon: "🌙",
    className: "dark",
    mediaQuery: "(prefers-color-scheme: dark)",
  },

  auto: {
    name: "Tự động",
    value: "auto",
    description: "Tự động theo cài đặt hệ thống",
    icon: "🌓",
    className: "auto",
    mediaQuery: "(prefers-color-scheme: no-preference)",
  },
} as const;

export type DarkModeOption = keyof typeof darkModeOptions;

// Dark mode color schemes
export const darkModeSchemes = {
  // Scheme 1: Material Design inspired
  material: {
    name: "Material",
    description: "Phong cách Material Design từ Google",
    colors: {
      background: {
        default: "#121212",
        paper: "#1e1e1e",
        elevated: "#252525",
      },
      surface: {
        primary: "#1e1e1e",
        secondary: "#2d2d2d",
        tertiary: "#383838",
      },
      text: {
        primary: "rgba(255, 255, 255, 0.87)",
        secondary: "rgba(255, 255, 255, 0.6)",
        disabled: "rgba(255, 255, 255, 0.38)",
      },
    },
  },

  // Scheme 2: True black for OLED
  oled: {
    name: "OLED",
    description: "Màu đen thuần cho màn hình OLED tiết kiệm pin",
    colors: {
      background: {
        default: "#000000",
        paper: "#0a0a0a",
        elevated: "#1a1a1a",
      },
      surface: {
        primary: "#000000",
        secondary: "#0f0f0f",
        tertiary: "#1f1f1f",
      },
      text: {
        primary: "rgba(255, 255, 255, 0.95)",
        secondary: "rgba(255, 255, 255, 0.7)",
        disabled: "rgba(255, 255, 255, 0.4)",
      },
    },
  },

  // Scheme 3: Soft dark
  soft: {
    name: "Mềm mại",
    description: "Giao diện tối nhẹ nhàng không gây mỏi mắt",
    colors: {
      background: {
        default: "#1a1a1a",
        paper: "#242424",
        elevated: "#2e2e2e",
      },
      surface: {
        primary: "#1f1f1f",
        secondary: "#2a2a2a",
        tertiary: "#353535",
      },
      text: {
        primary: "rgba(255, 255, 255, 0.85)",
        secondary: "rgba(255, 255, 255, 0.65)",
        disabled: "rgba(255, 255, 255, 0.35)",
      },
    },
  },

  // Scheme 4: Blue tint
  blue: {
    name: "Xanh dương",
    description: "Giao diện tối với sắc xanh dương nhẹ",
    colors: {
      background: {
        default: "#0f1419",
        paper: "#151b26",
        elevated: "#1e2633",
      },
      surface: {
        primary: "#151b26",
        secondary: "#1e2633",
        tertiary: "#283040",
      },
      text: {
        primary: "rgba(255, 255, 255, 0.9)",
        secondary: "rgba(186, 200, 216, 0.8)",
        disabled: "rgba(186, 200, 216, 0.4)",
      },
    },
  },
} as const;

export type DarkModeScheme = keyof typeof darkModeSchemes;

// Transition effects cho dark mode
export const darkModeTransitions = {
  none: {
    name: "Không hiệu ứng",
    duration: 0,
    easing: "linear",
    css: "none",
  },

  fade: {
    name: "Mờ dần",
    duration: 300,
    easing: "ease-in-out",
    css: "all 0.3s ease-in-out",
  },

  smooth: {
    name: "Mượt mà",
    duration: 500,
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    css: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
  },

  bounce: {
    name: "Nảy",
    duration: 600,
    easing: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    css: "all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  },
} as const;

export type DarkModeTransition = keyof typeof darkModeTransitions;

// Auto dark mode scheduling
export const autoSchedulePresets = {
  sunset: {
    name: "Theo hoàng hôn",
    description: "Tự động chuyển dark mode vào lúc hoàng hôn",
    startTime: "18:00",
    endTime: "06:00",
  },

  night: {
    name: "Ban đêm",
    description: "Chế độ tối từ 22h đến 6h sáng",
    startTime: "22:00",
    endTime: "06:00",
  },

  custom: {
    name: "Tùy chỉnh",
    description: "Tự đặt thời gian bật/tắt dark mode",
    startTime: "20:00",
    endTime: "07:00",
  },
} as const;

export type AutoSchedulePreset = keyof typeof autoSchedulePresets;

// Utility functions
export const getDarkModeOption = (mode: DarkModeOption) =>
  darkModeOptions[mode];

export const getDarkModeScheme = (scheme: DarkModeScheme) =>
  darkModeSchemes[scheme];

export const getDarkModeTransition = (transition: DarkModeTransition) =>
  darkModeTransitions[transition];

// Detect system preference
export const getSystemDarkMode = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

// Check if current time is in dark mode schedule
export const isInDarkSchedule = (preset: AutoSchedulePreset): boolean => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const schedule = autoSchedulePresets[preset];
  const [startHour, startMin] = schedule.startTime.split(":").map(Number);
  const [endHour, endMin] = schedule.endTime.split(":").map(Number);

  const startTime = startHour * 60 + startMin;
  const endTime = endHour * 60 + endMin;

  // Handle overnight schedule (e.g., 22:00 to 06:00)
  if (startTime > endTime) {
    return currentTime >= startTime || currentTime <= endTime;
  }

  return currentTime >= startTime && currentTime <= endTime;
};

// Generate CSS variables cho dark mode
export const darkModeCSSVars = (scheme: DarkModeScheme, isDark = true) => {
  if (!isDark) return {};

  const schemeColors = getDarkModeScheme(scheme).colors;

  return {
    "--dark-mode-scheme": scheme,
    "--bg-default": schemeColors.background.default,
    "--bg-paper": schemeColors.background.paper,
    "--bg-elevated": schemeColors.background.elevated,
    "--surface-primary": schemeColors.surface.primary,
    "--surface-secondary": schemeColors.surface.secondary,
    "--surface-tertiary": schemeColors.surface.tertiary,
    "--text-primary": schemeColors.text.primary,
    "--text-secondary": schemeColors.text.secondary,
    "--text-disabled": schemeColors.text.disabled,
  };
};

// Default settings
export const defaultDarkModeSettings = {
  mode: "auto" as DarkModeOption,
  scheme: "material" as DarkModeScheme,
  transition: "smooth" as DarkModeTransition,
  autoSchedule: "sunset" as AutoSchedulePreset,
  respectSystemPreference: true,
  enableAutoSchedule: false,
};

// Storage keys
export const storageKeys = {
  mode: "eyepax-dark-mode",
  scheme: "eyepax-dark-scheme",
  settings: "eyepax-dark-settings",
} as const;
