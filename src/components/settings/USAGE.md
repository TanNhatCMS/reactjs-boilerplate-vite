# 🎛️ Hướng dẫn sử dụng Settings System

## 🚀 Đã được tích hợp sẵn!

Settings system đã được tích hợp vào ứng dụng của bạn. Bạn có thể sử dụng ngay lập tức!

## 📍 Cách truy cập Settings

### 1. **Từ Header**

- Nhìn vào header của ứng dụng
- Tìm icon ⚙️ Settings bên cạnh icon theme toggle
- Click vào icon để mở Settings Drawer

### 2. **Từ URL trực tiếp**

- Truy cập `/settings-demo` để xem trang demo đầy đủ
- Truy cập `/dashboard` để xem trong context thực tế

## 🎨 Tính năng có sẵn

### **Theme Mode**

- ☀️ **Light Mode**: Giao diện sáng
- 🌙 **Dark Mode**: Giao diện tối
- 🌓 **Auto Mode**: Tự động theo hệ thống

### **Color Presets**

- 🔵 Mặc định (Blue)
- 💚 Lục bảo (Emerald)
- 💜 Tím (Violet)
- 🌹 Hồng (Rose)
- 🟡 Hổ phách (Amber)
- 🔷 Xanh ngọc (Cyan)

### **Layout Options**

- 📱 **Vertical**: Sidebar dọc (mặc định)
- 📟 **Horizontal**: Navigation ngang
- 🔲 **Mini**: Sidebar thu gọn

### **Accessibility**

- 👁️ **Normal Contrast**: Tương phản bình thường
- 👁️‍🗨️ **High Contrast**: Tương phản cao (WCAG AAA)
- 🔅 **Low Contrast**: Tương phản thấp

### **Advanced Options**

- 🖼️ **Stretch Mode**: Kéo giãn toàn màn hình
- 📱 **Compact Mode**: Thu gọn để tiết kiệm không gian
- ✨ **Animations**: Bật/tắt hiệu ứng chuyển động
- 🖥️ **Fullscreen**: Chế độ toàn màn hình

## 🔧 Sử dụng trong code

### **Hook Settings Context**

```tsx
import { useSettingsContext } from "@/components/settings";

function MyComponent() {
  const { themeMode, themeColorPresets, onUpdate, onToggle, onReset } =
    useSettingsContext();

  return (
    <div>
      <p>Current theme: {themeMode}</p>
      <button onClick={() => onUpdate("themeMode", "dark")}>
        Set Dark Mode
      </button>
    </div>
  );
}
```

### **Settings Trigger Button**

```tsx
import { SettingsTrigger } from "@/components/settings";

function Header() {
  return (
    <div className="header">
      <SettingsTrigger />
    </div>
  );
}
```

## 💾 Auto Save

Settings được tự động lưu vào `localStorage` với key `eyepax-settings`. Khi user reload trang, settings sẽ được khôi phục tự động.

## 🎯 Test Settings

1. **Mở Settings Drawer**: Click icon ⚙️ ở header
2. **Thay đổi Theme Mode**: Thử Light/Dark/Auto
3. **Chọn màu khác**: Click vào color presets
4. **Đổi Layout**: Thử Vertical/Horizontal/Mini
5. **Toggle Options**: Bật/tắt Compact mode, Animations...
6. **Reset**: Click nút Reset để về mặc định

## 🌟 Demo Page

Truy cập `/settings-demo` để xem:

- ✅ Tất cả options hoạt động
- ✅ Live preview settings
- ✅ Quick action buttons
- ✅ JSON output hiện tại
- ✅ Interactive examples

## 🎨 UI Features

- **Beautiful Animations**: Smooth transitions
- **Responsive Design**: Mobile-friendly
- **Accessibility**: WCAG compliant
- **Dark Mode**: Hoàn toàn hỗ trợ
- **Visual Feedback**: Active states, hover effects
- **Loading States**: Skeleton loading

## 🔥 Next Steps

Settings system đã sẵn sàng! Bạn có thể:

1. **Tùy chỉnh thêm colors**: Thêm preset mới trong `color-presets.tsx`
2. **Thêm options**: Mở rộng `types.ts` và tạo UI components
3. **Tích hợp theme**: Sử dụng settings để control CSS variables
4. **Custom styling**: Modify TailwindCSS classes theo ý muốn

Enjoy your new Settings system! 🎉
