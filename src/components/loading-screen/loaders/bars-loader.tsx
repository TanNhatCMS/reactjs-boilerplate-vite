import React from "react";
import { cn } from "../../../utils/cn";
import { type LoaderProps } from "../variants";

export function BarsLoader({ size, color }: LoaderProps) {
  const barHeight =
    size === "sm"
      ? "h-4"
      : size === "lg"
        ? "h-8"
        : size === "xl"
          ? "h-10"
          : "h-6";
  const bgColor = color || "bg-blue-600";

  return (
    <div className="flex items-end space-x-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={cn("w-1", barHeight, bgColor, "animate-pulse")}
          style={{
            animationDelay: `${i * 100}ms`,
            animationDuration: "1s",
          }}
        />
      ))}
    </div>
  );
}
