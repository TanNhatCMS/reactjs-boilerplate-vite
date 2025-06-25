import { cn } from "../../../utils/cn";
import { type LoaderProps } from "../variants";

export function PulseLoader({ size, color }: LoaderProps) {
  const pulseSize =
    size === "sm"
      ? "w-8 h-8"
      : size === "lg"
        ? "w-16 h-16"
        : size === "xl"
          ? "w-20 h-20"
          : "w-12 h-12";
  const bgColor = color || "bg-blue-600";

  return (
    <div
      className={cn(
        pulseSize,
        bgColor,
        "rounded-full animate-pulse opacity-75"
      )}
    />
  );
}
