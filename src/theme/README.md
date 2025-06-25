# 🎨 Theme System Documentation

## Giới thiệu

Theme System của Eyepax là một hệ thống quản lý giao diện hoàn chỉnh, được thiết kế để tương thích với TailwindCSS và cung cấp trải nghiệm tùy chỉnh tuyệt vời.

## 📁 Cấu trúc Thư mục

```
src/theme/
├── index.tsx           # Theme Provider và hooks chính
├── palette.ts          # Hệ thống màu sắc
├── typography.ts       # Hệ thống font chữ
├── shadows.ts          # Bóng đổ chuẩn
├── custom-shadows.ts   # Bóng đổ tùy chỉnh (tiếng Việt)
├── css.ts             # CSS utilities
├── options/
│   └── presets.ts     # Các preset màu sắc, font...
└── README.md          # Tài liệu này
```

## 🚀 Cách sử dụng

### 1. Khởi tạo Theme Provider

```tsx
import { ThemeProvider } from "./theme";

function App() {
  return (
    <ThemeProvider defaultMode="light">{/* Ứng dụng của bạn */}</ThemeProvider>
  );
}
```

### 2. Sử dụng Theme Hooks

#### useTheme() - Quản lý theme

```tsx
import { useTheme } from "./theme";

function HeaderComponent() {
  const { theme, isDark, toggleMode, setMode, setPrimaryColor } = useTheme();

  return (
    <button onClick={toggleMode}>{isDark ? "🌙" : "☀️"} Toggle Theme</button>
  );
}
```

#### useThemeStyles() - Sử dụng styles

```tsx
import { useThemeStyles } from "./theme";

function CardComponent() {
  const styles = useThemeStyles();

  return (
    <div
      style={{
        backgroundColor: styles.palette.background.paper,
        boxShadow: styles.css.glassmorphism({ blur: 10 }),
        borderRadius: styles.borderRadius,
      }}
    >
      Content
    </div>
  );
}
```

#### useResponsive() - Responsive design

```tsx
import { useResponsive } from "./theme";

function ResponsiveComponent() {
  const { isMobile, isTablet, isDesktop } = useResponsive();

  return (
    <div
      className={`
      ${isMobile ? "p-4" : "p-8"}
      ${isTablet ? "max-w-2xl" : "max-w-4xl"}
    `}
    >
      Content
    </div>
  );
}
```

## 🎨 Hệ thống Màu sắc (Palette)

### Màu chính (Primary Colors)

```tsx
palette.primary[50]; // Lightest
palette.primary[500]; // Default
palette.primary[900]; // Darkest
```

### Màu trạng thái (Status Colors)

```tsx
palette.success[500]; // Xanh lá - thành công
palette.warning[500]; // Vàng - cảnh báo
palette.error[500]; // Đỏ - lỗi
palette.info[500]; // Xanh dương - thông tin
```

### Gradients

```tsx
palette.gradients.primary; // Gradient chính
palette.gradients.sunset; // Gradient hoàng hôn
palette.gradients.ocean; // Gradient đại dương
```

## ✍️ Typography System

### Sử dụng Typography

```tsx
// Trong CSS-in-JS
const titleStyle = {
  ...typography.heading.h1,
  color: palette.text.primary,
};

// Trong Tailwind (sử dụng CSS variables)
<h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-family)" }}>
  Tiêu đề
</h1>;
```

### Các variants có sẵn

- `typography.display.*` - Cho hero sections
- `typography.heading.*` - Cho tiêu đề (h1-h6)
- `typography.body.*` - Cho nội dung chính
- `typography.label.*` - Cho nhãn và caption

## 🌑 Shadow System

### Custom Shadows (Tiếng Việt)

```tsx
import { customShadows } from "./custom-shadows";

// Bóng đổ cho card
boxShadow: customShadows.card.nhe; // Nhẹ
boxShadow: customShadows.card.vua; // Vừa
boxShadow: customShadows.card.nang; // Nặng

// Bóng đổ có màu
boxShadow: customShadows.colored.primary.vua;

// Bóng đổ glow
boxShadow: customShadows.glow.primary;
```

### Utility Functions

```tsx
import { createShadow, combineShadows } from "./custom-shadows";

const customShadow = createShadow(0, 4, 12, 0, "rgba(0,0,0,0.1)");
const multiShadow = combineShadows(
  customShadows.card.nhe,
  customShadows.glow.primary
);
```

## 🛠️ CSS Utilities

### Glassmorphism

```tsx
import { glassmorphism } from "./css";

const glassStyle = glassmorphism({
  blur: 10,
  opacity: 0.1,
  border: true,
});
```

### Background Effects

```tsx
import { bgBlur, bgGradient, textGradient } from "./css";

// Background blur
const blurStyle = bgBlur({ blur: 6, opacity: 0.8 });

// Background gradient
const gradientStyle = bgGradient({
  direction: "to bottom",
  color: "rgba(0,0,0,0.5)",
});

// Text gradient
const textStyle = textGradient(palette.gradients.primary);
```

### Animations

```tsx
import { hoverLift, pulse, fadeIn } from "./css";

// Hover effects
const buttonStyle = {
  ...hoverLift,
  transition: "all 0.3s ease",
};

// Animations
const loadingStyle = pulse;
const appearStyle = fadeIn;
```

## 🎯 Presets System

### Color Presets

```tsx
import { colorPresets, getColorPreset } from "./options/presets";

const bluePreset = getColorPreset("default");
const emeraldPreset = getColorPreset("emerald");

// Thay đổi theme color
setPrimaryColor("emerald");
```

### Gradient Presets

```tsx
import { gradientPresets } from "./options/presets";

const oceanGradient = gradientPresets.ocean.gradient;
const sunsetGradient = gradientPresets.sunset.gradient;
```

## 📱 Responsive Breakpoints

```tsx
import { breakpoints, mediaQuery } from "./css";

// CSS-in-JS
const responsiveStyle = {
  padding: "1rem",
  [mediaQuery.up("md")]: {
    padding: "2rem",
  },
  [mediaQuery.down("sm")]: {
    padding: "0.5rem",
  },
};
```

## 🔧 Tùy chỉnh Theme

### Thay đổi cấu hình

```tsx
const {
  setPrimaryColor,
  setBorderRadius,
  setFontFamily,
  setCompact,
  resetTheme,
} = useTheme();

// Thay đổi màu chính
setPrimaryColor("emerald");

// Thay đổi bo góc
setBorderRadius(12);

// Thay đổi font
setFontFamily("Poppins, sans-serif");

// Chế độ compact
setCompact(true);

// Reset về mặc định
resetTheme();
```

## 💡 Best Practices

### 1. Sử dụng CSS Variables

```css
/* Sử dụng trong CSS */
.my-component {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border-radius: var(--border-radius);
  font-family: var(--font-family);
}
```

### 2. Kết hợp với TailwindCSS

```tsx
// Tốt: Kết hợp Tailwind với theme variables
<div className="p-4 rounded-lg" style={{
  backgroundColor: palette.background.paper,
  boxShadow: customShadows.card.nhe
}}>

// Tốt hơn: Sử dụng CSS variables
<div className="p-4 rounded-lg bg-[var(--bg-primary)] text-[var(--text-primary)]">
```

### 3. Responsive Design

```tsx
const { isMobile } = useResponsive();

return (
  <div
    className={cn(
      "container mx-auto",
      isMobile ? "px-4" : "px-8",
      isMobile ? "py-4" : "py-8"
    )}
  >
    {content}
  </div>
);
```

## 🎭 Dark Mode Support

Theme system tự động hỗ trợ dark mode:

```tsx
// Auto-switching dựa trên system preference
<ThemeProvider defaultMode="auto">

// Manual control
const { setMode } = useTheme();
setMode('dark');  // 'light' | 'dark' | 'auto'
```

## 🎪 Demo Components

Xem file `header.tsx` để thấy ví dụ thực tế về cách sử dụng theme system với:

- Glassmorphism effects
- Custom shadows
- Responsive design
- Dark mode support
- Animation effects

## 🔗 Tích hợp với TailwindCSS

Theme system này được thiết kế để hoạt động song song với TailwindCSS:

1. **CSS Variables**: Tự động cập nhật CSS custom properties
2. **Dark Mode**: Sử dụng class `dark` của Tailwind
3. **Responsive**: Tương thích với breakpoints của Tailwind
4. **Utilities**: Cung cấp JS-in-CSS cho những trường hợp phức tạp

---

Với theme system này, bạn có thể tạo ra giao diện nhất quán, đẹp mắt và dễ tùy chỉnh cho ứng dụng Eyepax! 🚀
