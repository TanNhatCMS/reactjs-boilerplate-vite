import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";

export interface RHFSelectProps {
  name: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  options: Array<{
    value: string | number;
    label: string;
    disabled?: boolean;
  }>;
}

export function RHFSelect({
  name,
  label,
  placeholder = "Chọn một tùy chọn",
  helperText,
  disabled = false,
  required = false,
  className,
  options,
  ...other
}: RHFSelectProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("space-y-2", className)}>
          {label && (
            <label
              htmlFor={name}
              className="block text-sm font-medium text-foreground mb-1"
            >
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}

          <div className="relative">
            <select
              {...field}
              id={name}
              disabled={disabled}
              className={cn(
                "w-full px-3 py-2 bg-input border rounded-lg transition-colors appearance-none",
                "text-foreground",
                "focus:ring-1 ring-primary focus:border-primary",
                "pr-10", // Space for chevron
                error
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-border",
                disabled && "opacity-50 cursor-not-allowed"
              )}
              {...other}
            >
              {placeholder && (
                <option value="" disabled>
                  {placeholder}
                </option>
              )}
              {options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="bg-input text-foreground"
                >
                  {option.label}
                </option>
              ))}
            </select>

            {/* Custom chevron icon */}
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {(error?.message || helperText) && (
            <p
              className={cn(
                "text-sm",
                error?.message ? "text-red-500" : "text-muted-foreground"
              )}
            >
              {error?.message || helperText}
            </p>
          )}
        </div>
      )}
    />
  );
}
