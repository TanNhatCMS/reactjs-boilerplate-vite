# 🎛️ Theme Options

Folder này chứa tất cả các options và presets cho theme system của Eyepax.

## 📁 Cấu trúc Files

### `presets.ts`

- **Color Presets**: 12 bộ màu có sẵn (default, emerald, violet, rose, ...)
- **Gradient Presets**: 8 gradient đẹp (ocean, sunset, forest, ...)
- **Border Radius Presets**: 5 kiểu bo góc (none, small, medium, large, full)
- **Font Family Presets**: 5 font chữ (inter, poppins, roboto, system, monospace)

### `contrast.ts`

- **Contrast Levels**: 3 mức độ tương phản (normal, high, low)
- **Accessibility**: Hỗ trợ WCAG AA/AAA standards
- **Dynamic Colors**: Màu sắc tự động theo contrast level

### `dark-mode.ts`

- **Dark Mode Options**: 3 chế độ (light, dark, auto)
- **Dark Schemes**: 4 theme tối (material, oled, soft, blue)
- **Transitions**: 4 hiệu ứng chuyển đổi (none, fade, smooth, bounce)
- **Auto Schedule**: Lập lịch tự động dark mode

### `index.ts`

- Export tất cả modules
- Validation helpers
- Quick access functions

## 🚀 Cách sử dụng

### Import từ index

```tsx
import {
  colorPresets,
  getColorPreset,
  contrastLevels,
  darkModeOptions,
  themeOptions,
} from "@/theme/options";
```

### Sử dụng presets

```tsx
// Lấy color preset
const bluePreset = getColorPreset("default");
console.log(bluePreset.primary); // '#3b82f6'

// Lấy contrast colors
const colors = getContrastColors("high", true); // high contrast, dark mode

// Thiết lập dark mode
const settings = {
  mode: "auto",
  scheme: "material",
  transition: "smooth",
};
```

### Validation

```tsx
// Kiểm tra tính hợp lệ
if (isValidColorPreset("emerald")) {
  // Sử dụng emerald preset
}

if (isValidContrastLevel("high")) {
  // Áp dụng high contrast
}
```

## 🎨 Ví dụ thực tế

```tsx
import { useTheme } from "@/theme";
import { getColorPreset, getDarkModeScheme } from "@/theme/options";

function ThemeControls() {
  const { setPrimaryColor, setMode, isDark } = useTheme();

  // Thay đổi màu chính
  const handleColorChange = (preset: string) => {
    setPrimaryColor(preset);
  };

  // Lấy thông tin scheme hiện tại
  const currentScheme = getDarkModeScheme("material");

  return (
    <div>
      <h3>Theme Controls</h3>
      <button onClick={() => handleColorChange("emerald")}>
        Emerald Theme
      </button>
      <button onClick={() => setMode("dark")}>Dark Mode</button>
    </div>
  );
}
```

---

Tất cả options này được thiết kế để hoạt động liền mạch với theme system chính và tương thích hoàn toàn với TailwindCSS! 🎉
