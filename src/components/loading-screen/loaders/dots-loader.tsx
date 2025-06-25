import { cn } from "../../../utils/cn";
import { type LoaderProps } from "../variants";

export function DotsLoader({ size, color }: LoaderProps) {
  const dotSize =
    size === "sm"
      ? "w-2 h-2"
      : size === "lg"
        ? "w-4 h-4"
        : size === "xl"
          ? "w-5 h-5"
          : "w-3 h-3";
  const bgColor = color || "bg-blue-600";

  return (
    <div className="flex space-x-2">
      <div
        className={cn(dotSize, bgColor, "rounded-full animate-bounce")}
        style={{ animationDelay: "0ms" }}
      />
      <div
        className={cn(dotSize, bgColor, "rounded-full animate-bounce")}
        style={{ animationDelay: "150ms" }}
      />
      <div
        className={cn(dotSize, bgColor, "rounded-full animate-bounce")}
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
}
