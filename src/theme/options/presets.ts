// Color presets cho theme system
export const colorPresets = {
  default: {
    name: "Mặc định",
    primary: "#3b82f6", // Blue
    description: "Màu xanh dương cổ điển và tin cậy",
  },

  emerald: {
    name: "Lục bảo",
    primary: "#10b981", // Emerald
    description: "Màu xanh lá tươi mát và tự nhiên",
  },

  violet: {
    name: "Tím",
    primary: "#8b5cf6", // Violet
    description: "Màu tím sang trọng và sáng tạo",
  },

  rose: {
    name: "Hồng",
    primary: "#f43f5e", // Rose
    description: "Màu hồng ấm áp và năng động",
  },

  amber: {
    name: "Hổ phách",
    primary: "#f59e0b", // Amber
    description: "Màu vàng ấm áp và tích cực",
  },

  cyan: {
    name: "Xanh ngọc",
    primary: "#06b6d4", // Cyan
    description: "Màu xanh ngọc tươi mới và hiện đại",
  },

  indigo: {
    name: "Chàm",
    primary: "#6366f1", // Indigo
    description: "Màu chàm sâu lắng và chuyên nghiệp",
  },

  pink: {
    name: "Hồng phấn",
    primary: "#ec4899", // Pink
    description: "Màu hồng phấn dịu dàng và nữ tính",
  },

  teal: {
    name: "Xanh mòng két",
    primary: "#14b8a6", // Teal
    description: "Màu xanh mòng két cân bằng và hài hòa",
  },

  orange: {
    name: "Cam",
    primary: "#f97316", // Orange
    description: "Màu cam rực rỡ và năng lượng",
  },

  sky: {
    name: "Xanh trời",
    primary: "#0ea5e9", // Sky
    description: "Màu xanh trời trong vắt và tự do",
  },

  purple: {
    name: "Tím than",
    primary: "#a855f7", // Purple
    description: "Màu tím than bí ẩn và quyến rũ",
  },
} as const;

export type ColorPreset = keyof typeof colorPresets;

// Gradient presets
export const gradientPresets = {
  ocean: {
    name: "Đại dương",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    description: "Gradient xanh dương như đại dương sâu thẳm",
  },

  sunset: {
    name: "Hoàng hôn",
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    description: "Gradient ấm áp như ánh hoàng hôn",
  },

  forest: {
    name: "Rừng xanh",
    gradient: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)",
    description: "Gradient xanh lá như rừng cây tươi tốt",
  },

  aurora: {
    name: "Cực quang",
    gradient: "linear-gradient(135deg, #00c9ff 0%, #92fe9d 100%)",
    description: "Gradient lung linh như cực quang bắc",
  },

  volcano: {
    name: "Núi lửa",
    gradient: "linear-gradient(135deg, #ff8a80 0%, #ff5722 100%)",
    description: "Gradient nóng bỏng như núi lửa",
  },

  galaxy: {
    name: "Thiên hà",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    description: "Gradient bí ẩn như thiên hà",
  },

  neon: {
    name: "Neon",
    gradient: "linear-gradient(135deg, #fc00ff 0%, #00dbde 100%)",
    description: "Gradient sáng rực như đèn neon",
  },

  mint: {
    name: "Bạc hà",
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    description: "Gradient dịu mát như bạc hà",
  },
} as const;

export type GradientPreset = keyof typeof gradientPresets;

// Theme mode descriptions
export const themeModeDescriptions = {
  light: {
    name: "Sáng",
    description: "Giao diện sáng dễ nhìn cho ban ngày",
    icon: "☀️",
  },
  dark: {
    name: "Tối",
    description: "Giao diện tối dễ chịu cho ban đêm",
    icon: "🌙",
  },
  auto: {
    name: "Tự động",
    description: "Tự động chuyển đổi theo hệ thống",
    icon: "🌓",
  },
} as const;

// Border radius presets
export const borderRadiusPresets = {
  none: { value: 0, name: "Không bo góc", description: "Các góc vuông vắn" },
  small: { value: 4, name: "Nhỏ", description: "Bo góc nhẹ nhàng" },
  medium: { value: 8, name: "Vừa", description: "Bo góc cân bằng" },
  large: { value: 12, name: "Lớn", description: "Bo góc mềm mại" },
  full: { value: 9999, name: "Tròn", description: "Bo góc hoàn toàn" },
} as const;

export type BorderRadiusPreset = keyof typeof borderRadiusPresets;

// Font family presets
export const fontFamilyPresets = {
  inter: {
    name: "Inter",
    value:
      'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    description: "Font hiện đại và dễ đọc",
  },

  poppins: {
    name: "Poppins",
    value:
      '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    description: "Font thân thiện và năng động",
  },

  roboto: {
    name: "Roboto",
    value:
      '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    description: "Font Google cổ điển",
  },

  system: {
    name: "Hệ thống",
    value: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    description: "Font mặc định của hệ thống",
  },

  monospace: {
    name: "Monospace",
    value:
      '"Fira Code", "Cascadia Code", Consolas, Monaco, "Andale Mono", monospace',
    description: "Font đơn khoảng cho lập trình",
  },
} as const;

export type FontFamilyPreset = keyof typeof fontFamilyPresets;

// Default preset configurations
export const defaultPresets = {
  colorPreset: "default" as ColorPreset,
  gradientPreset: "ocean" as GradientPreset,
  borderRadiusPreset: "medium" as BorderRadiusPreset,
  fontFamilyPreset: "inter" as FontFamilyPreset,
};

// Helper functions
export const getColorPreset = (preset: ColorPreset) => colorPresets[preset];
export const getGradientPreset = (preset: GradientPreset) =>
  gradientPresets[preset];
export const getBorderRadiusPreset = (preset: BorderRadiusPreset) =>
  borderRadiusPresets[preset];
export const getFontFamilyPreset = (preset: FontFamilyPreset) =>
  fontFamilyPresets[preset];

// Get all available presets
export const getAllColorPresets = () => Object.entries(colorPresets);
export const getAllGradientPresets = () => Object.entries(gradientPresets);
export const getAllBorderRadiusPresets = () =>
  Object.entries(borderRadiusPresets);
export const getAllFontFamilyPresets = () => Object.entries(fontFamilyPresets);
