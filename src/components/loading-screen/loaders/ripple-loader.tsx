import { cn } from "../../../utils/cn";
import { type LoaderProps } from "../variants";

export function RippleLoader({ size, color }: LoaderProps) {
  const rippleSize =
    size === "sm"
      ? "w-8 h-8"
      : size === "lg"
        ? "w-16 h-16"
        : size === "xl"
          ? "w-20 h-20"
          : "w-12 h-12";
  const borderColor = color || "border-blue-600";

  return (
    <div className="relative">
      <div
        className={cn(
          rippleSize,
          "rounded-full",
          borderColor,
          "border-2 animate-ping absolute"
        )}
      />
      <div
        className={cn(
          rippleSize,
          "rounded-full",
          borderColor,
          "border-2 animate-ping absolute"
        )}
        style={{ animationDelay: "1s" }}
      />
    </div>
  );
}
