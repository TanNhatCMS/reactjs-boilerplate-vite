import React from "react";
import { BaseOption, OptionItem, ToggleSwitch } from "./base-option";
import { useSettingsContext } from "../context";

// Icons
const SunIcon = () => (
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
      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
    />
  </svg>
);

const MoonIcon = () => (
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
      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
    />
  </svg>
);

const AutoIcon = () => (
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
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  </svg>
);

const LTRIcon = () => (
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
      d="M13 7l5 5m0 0l-5 5m5-5H6"
    />
  </svg>
);

const RTLIcon = () => (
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
      d="M11 17l-5-5m0 0l5-5m-5 5h12"
    />
  </svg>
);

const ContrastIcon = () => (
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
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
);

// Theme Mode Options
export const ThemeModeOptions: React.FC = () => {
  const { themeMode, onUpdate } = useSettingsContext();

  const modes = [
    { value: "light", label: "Sáng", icon: <SunIcon /> },
    { value: "dark", label: "Tối", icon: <MoonIcon /> },
    { value: "auto", label: "Tự động", icon: <AutoIcon /> },
  ];

  return (
    <BaseOption
      title="Chế độ sáng tối"
      description="Chọn giao diện sáng, tối hoặc tự động theo hệ thống"
    >
      <div className="space-y-2">
        {modes.map((mode) => (
          <OptionItem
            key={mode.value}
            label={mode.label}
            value={mode.value}
            isActive={themeMode === mode.value}
            onClick={() => onUpdate("themeMode", mode.value)}
            icon={mode.icon}
          />
        ))}
      </div>
    </BaseOption>
  );
};

// Theme Direction Options
export const ThemeDirectionOptions: React.FC = () => {
  const { themeDirection, onUpdate } = useSettingsContext();

  const directions = [
    { value: "ltr", label: "Trái sang phải (LTR)", icon: <LTRIcon /> },
    { value: "rtl", label: "Phải sang trái (RTL)", icon: <RTLIcon /> },
  ];

  return (
    <BaseOption
      title="Hướng hiển thị"
      description="Chọn hướng đọc và bố trí giao diện"
    >
      <div className="space-y-2">
        {directions.map((direction) => (
          <OptionItem
            key={direction.value}
            label={direction.label}
            value={direction.value}
            isActive={themeDirection === direction.value}
            onClick={() => onUpdate("themeDirection", direction.value)}
            icon={direction.icon}
          />
        ))}
      </div>
    </BaseOption>
  );
};

// Theme Contrast Options
export const ThemeContrastOptions: React.FC = () => {
  const { themeContrast, onUpdate } = useSettingsContext();

  const contrasts = [
    {
      value: "normal",
      label: "Bình thường",
      icon: <ContrastIcon />,
      preview: <div className="w-3 h-3 bg-gray-400 rounded-full" />,
    },
    {
      value: "high",
      label: "Tương phản cao",
      icon: <ContrastIcon />,
      preview: <div className="w-3 h-3 bg-black dark:bg-white rounded-full" />,
    },
    {
      value: "low",
      label: "Tương phản thấp",
      icon: <ContrastIcon />,
      preview: <div className="w-3 h-3 bg-gray-300 rounded-full" />,
    },
  ];

  return (
    <BaseOption
      title="Độ tương phản"
      description="Điều chỉnh độ tương phản cho khả năng tiếp cận tốt hơn"
    >
      <div className="space-y-2">
        {contrasts.map((contrast) => (
          <OptionItem
            key={contrast.value}
            label={contrast.label}
            value={contrast.value}
            isActive={themeContrast === contrast.value}
            onClick={() => onUpdate("themeContrast", contrast.value)}
            icon={contrast.icon}
            preview={contrast.preview}
          />
        ))}
      </div>
    </BaseOption>
  );
};

// Advanced Options (toggles)
export const AdvancedOptions: React.FC = () => {
  const { themeStretch, compactMode, enableAnimations, fullscreen, onUpdate } =
    useSettingsContext();

  const toggleOptions = [
    {
      key: "themeStretch",
      label: "Kéo giãn toàn màn hình",
      description: "Mở rộng nội dung ra toàn bộ chiều rộng màn hình",
      value: themeStretch,
    },
    {
      key: "compactMode",
      label: "Chế độ thu gọn",
      description: "Giảm padding và margin để tiết kiệm không gian",
      value: compactMode,
    },
    {
      key: "enableAnimations",
      label: "Hiệu ứng chuyển động",
      description: "Bật/tắt animations và transitions",
      value: enableAnimations,
    },
    {
      key: "fullscreen",
      label: "Chế độ toàn màn hình",
      description: "Ẩn thanh địa chỉ và thanh công cụ trình duyệt",
      value: fullscreen,
    },
  ];

  return (
    <BaseOption
      title="Tùy chọn nâng cao"
      description="Cài đặt bổ sung cho giao diện"
    >
      <div className="space-y-4">
        {toggleOptions.map((option) => (
          <div
            key={option.key}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
          >
            <div className="flex-1">
              <div className="font-medium text-sm text-gray-900 dark:text-gray-100">
                {option.label}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {option.description}
              </div>
            </div>
            <ToggleSwitch
              checked={option.value}
              onChange={(checked) => onUpdate(option.key as any, checked)}
            />
          </div>
        ))}
      </div>
    </BaseOption>
  );
};
