import { cn } from "../../../utils/cn";

interface SkeletonLoaderProps {
  size: string;
}

export function SkeletonLoader({ size }: SkeletonLoaderProps) {
  const skeletonHeight =
    size === "sm"
      ? "h-20"
      : size === "lg"
        ? "h-40"
        : size === "xl"
          ? "h-60"
          : "h-32";

  return (
    <div className="w-full space-y-4">
      <div
        className={cn("bg-gray-300 rounded-lg animate-pulse", skeletonHeight)}
      />
      <div className="space-y-2">
        <div className="h-4 bg-gray-300 rounded animate-pulse" />
        <div className="h-4 bg-gray-300 rounded animate-pulse w-5/6" />
        <div className="h-4 bg-gray-300 rounded animate-pulse w-4/6" />
      </div>
    </div>
  );
}
