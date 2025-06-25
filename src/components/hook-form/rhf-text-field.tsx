import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { cn } from "../../utils/cn";

export interface RHFTextFieldProps {
  name: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  type?: "text" | "email" | "password" | "number" | "tel" | "url";
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

export function RHFTextField({
  name,
  label,
  placeholder,
  helperText,
  type = "text",
  multiline = false,
  rows = 3,
  disabled = false,
  required = false,
  className,
  startAdornment,
  endAdornment,
  ...other
}: RHFTextFieldProps) {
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
            {startAdornment && (
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                {startAdornment}
              </div>
            )}

            {multiline ? (
              <textarea
                {...field}
                id={name}
                placeholder={placeholder}
                disabled={disabled}
                rows={rows}
                className={cn(
                  "w-full px-3 py-2 bg-input border rounded-lg transition-colors resize-none",
                  "text-foreground placeholder:text-muted-foreground",
                  "focus:ring-1 ring-primary focus:border-primary",
                  startAdornment && "pl-10",
                  endAdornment && "pr-10",
                  error
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-border",
                  disabled && "opacity-50 cursor-not-allowed"
                )}
                {...other}
              />
            ) : (
              <input
                {...field}
                id={name}
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                className={cn(
                  "w-full px-3 py-2 bg-input border rounded-lg transition-colors",
                  "text-foreground placeholder:text-muted-foreground",
                  "focus:ring-1 ring-primary focus:border-primary",
                  startAdornment && "pl-10",
                  endAdornment && "pr-10",
                  error
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-border",
                  disabled && "opacity-50 cursor-not-allowed"
                )}
                {...other}
              />
            )}

            {endAdornment && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                {endAdornment}
              </div>
            )}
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
