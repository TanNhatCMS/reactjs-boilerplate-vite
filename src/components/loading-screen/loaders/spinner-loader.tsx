import { cn } from "../../../utils/cn";
import { type LoaderProps } from "../variants";

export function SpinnerLoader({ size, color }: LoaderProps) {
  const spinnerSize =
    size === "sm"
      ? "w-6 h-6"
      : size === "lg"
        ? "w-12 h-12"
        : size === "xl"
          ? "w-16 h-16"
          : "w-8 h-8";
  const borderColor = color || "border-blue-600";

  return (
    <div
      className={cn(
        spinnerSize,
        "animate-spin rounded-full border-4 border-gray-200",
        borderColor,
        "border-t-transparent"
      )}
    />
  );
}
