import React from "react";
import { cn } from "../../../utils/cn";
import { BaseOption } from "./base-option";
import { useSettingsContext } from "../context";

// Color presets data
const colorPresets = {
  default: { name: "Mặc định", color: "#3b82f6" },
  emerald: { name: "Lục bảo", color: "#10b981" },
  violet: { name: "Tím", color: "#8b5cf6" },
  rose: { name: "Hồng", color: "#f43f5e" },
  amber: { name: "Hổ phách", color: "#f59e0b" },
  cyan: { name: "Xanh ngọc", color: "#06b6d4" },
} as const;

interface ColorPresetProps {
  color: string;
  name: string;
  isActive: boolean;
  onClick: () => void;
}

const ColorPreset: React.FC<ColorPresetProps> = ({
  color,
  name,
  isActive,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex flex-col items-center p-3 rounded-lg transition-all duration-200",
        "border-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700",
        {
          "border-gray-200 dark:border-gray-600": !isActive,
          "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/20":
            isActive,
        }
      )}
    >
      {/* Color circle */}
      <div className="relative mb-2">
        <div
          className={cn(
            "w-8 h-8 rounded-full transition-all duration-200",
            "shadow-lg group-hover:scale-110",
            {
              "ring-2 ring-blue-500 ring-offset-2 ring-offset-white dark:ring-offset-gray-800":
                isActive,
            }
          )}
          style={{ backgroundColor: color }}
        />

        {/* Active checkmark */}
        {isActive && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
            <svg
              className="w-2.5 h-2.5 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Color name */}
      <span
        className={cn(
          "text-xs font-medium text-center transition-colors duration-200",
          isActive
            ? "text-blue-900 dark:text-blue-100"
            : "text-gray-600 dark:text-gray-400"
        )}
      >
        {name}
      </span>

      {/* Hover effect */}
      <div
        className={cn(
          "absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200",
          "bg-gradient-to-br from-white/50 to-transparent dark:from-white/10"
        )}
      />
    </button>
  );
};

export const ColorPresetsOptions: React.FC = () => {
  const { themeColorPresets, onUpdate } = useSettingsContext();

  return (
    <BaseOption
      title="Bảng màu"
      description="Chọn bộ màu chủ đạo cho giao diện"
    >
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(colorPresets).map(([key, preset]) => (
          <ColorPreset
            key={key}
            color={preset.color}
            name={preset.name}
            isActive={themeColorPresets === key}
            onClick={() => onUpdate("themeColorPresets", key)}
          />
        ))}
      </div>

      {/* Current color preview */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Màu hiện tại:
          </span>
          <div className="flex items-center space-x-2">
            <div
              className="w-4 h-4 rounded-full border border-gray-300 dark:border-gray-600"
              style={{
                backgroundColor:
                  colorPresets[themeColorPresets as keyof typeof colorPresets]
                    ?.color,
              }}
            />
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {
                colorPresets[themeColorPresets as keyof typeof colorPresets]
                  ?.name
              }
            </span>
          </div>
        </div>
      </div>
    </BaseOption>
  );
};
