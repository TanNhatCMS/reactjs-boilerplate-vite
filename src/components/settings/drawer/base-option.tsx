import React from "react";
import { cn } from "../../../utils/cn";
import type { BaseOptionProps } from "../types";

export const BaseOption: React.FC<BaseOptionProps> = ({
  title,
  description,
  children,
  className,
}) => {
  return (
    <div className={cn("mb-6", className)}>
      {/* Title và description */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">
          {title}
        </h4>
        {description && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">{children}</div>
    </div>
  );
};

// Option Item Component
interface OptionItemProps {
  label: string;
  value: string | boolean;
  isActive: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  preview?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export const OptionItem: React.FC<OptionItemProps> = ({
  label,
  isActive,
  onClick,
  icon,
  preview,
  disabled = false,
  className,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        // Base styles
        "relative w-full p-3 rounded-lg border-2 transition-all duration-200",
        "flex items-center justify-between group",

        // States
        {
          // Active state
          "border-blue-500 bg-blue-50 dark:bg-blue-900/20": isActive,
          "shadow-lg shadow-blue-500/20": isActive,

          // Inactive state
          "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800":
            !isActive,
          "hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700":
            !isActive,

          // Disabled state
          "opacity-50 cursor-not-allowed": disabled,
          "cursor-pointer": !disabled,
        },
        className
      )}
    >
      {/* Left side - Icon + Label */}
      <div className="flex items-center space-x-3">
        {icon && (
          <div
            className={cn(
              "flex-shrink-0 transition-colors duration-200",
              isActive
                ? "text-blue-600 dark:text-blue-400"
                : "text-gray-400 dark:text-gray-500"
            )}
          >
            {icon}
          </div>
        )}

        <span
          className={cn(
            "text-sm font-medium transition-colors duration-200",
            isActive
              ? "text-blue-900 dark:text-blue-100"
              : "text-gray-700 dark:text-gray-300"
          )}
        >
          {label}
        </span>
      </div>

      {/* Right side - Preview/Check */}
      <div className="flex items-center space-x-2">
        {preview && <div className="flex-shrink-0">{preview}</div>}

        {/* Active indicator */}
        {isActive && (
          <div className="flex-shrink-0">
            <svg
              className="w-4 h-4 text-blue-600 dark:text-blue-400"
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

      {/* Active glow effect */}
      {isActive && (
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 pointer-events-none" />
      )}
    </button>
  );
};

// Toggle Switch Component
interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md";
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  size = "md",
}) => {
  const sizeClasses = {
    sm: "w-8 h-4",
    md: "w-11 h-6",
  };

  const thumbClasses = {
    sm: "w-3 h-3",
    md: "w-5 h-5",
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={cn(
        // Base styles
        "relative inline-flex items-center rounded-full transition-colors duration-200",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
        sizeClasses[size],

        // States
        {
          "bg-blue-600": checked && !disabled,
          "bg-gray-300 dark:bg-gray-600": !checked && !disabled,
          "opacity-50 cursor-not-allowed": disabled,
          "cursor-pointer": !disabled,
        }
      )}
    >
      <span
        className={cn(
          "inline-block rounded-full bg-white shadow-lg transition-transform duration-200",
          thumbClasses[size],
          {
            "transform translate-x-5": checked && size === "md",
            "transform translate-x-4": checked && size === "sm",
            "translate-x-0": !checked,
          }
        )}
      />
    </button>
  );
};
