import React from "react";
import { cn } from "../../utils/cn";
import { loadingVariants, type LoadingScreenProps } from "./variants";
import {
  DotsLoader,
  SpinnerLoader,
  PulseLoader,
  BarsLoader,
  RippleLoader,
  SkeletonLoader,
} from "./loaders";

export const LoadingScreen = React.forwardRef<
  HTMLDivElement,
  LoadingScreenProps
>(({ className, variant, size, overlay, text, color, ...props }, ref) => {
  const renderLoader = () => {
    const loaderProps = { size: size || "md", color };

    switch (variant) {
      case "dots":
        return <DotsLoader {...loaderProps} />;
      case "pulse":
        return <PulseLoader {...loaderProps} />;
      case "bars":
        return <BarsLoader {...loaderProps} />;
      case "ripple":
        return <RippleLoader {...loaderProps} />;
      case "skeleton":
        return <SkeletonLoader size={size || "md"} />;
      default:
        return <SpinnerLoader {...loaderProps} />;
    }
  };

  return (
    <div
      className={cn(
        loadingVariants({ variant, size, overlay }),
        overlay && "flex-col",
        className
      )}
      ref={ref}
      {...props}
    >
      {overlay && (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-4 flex flex-col items-center space-y-4">
          {renderLoader()}
          {text && (
            <p className="text-gray-700 text-center font-medium">{text}</p>
          )}
        </div>
      )}

      {!overlay && (
        <div className="flex flex-col items-center space-y-4">
          {renderLoader()}
          {text && (
            <p className="text-gray-700 text-center font-medium">{text}</p>
          )}
        </div>
      )}
    </div>
  );
});

LoadingScreen.displayName = "LoadingScreen";
