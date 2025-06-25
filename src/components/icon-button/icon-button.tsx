import React, { useState } from "react";
import { cn } from "../../utils/cn";
import { type IconButtonProps, iconButtonVariants } from "./variants";

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant,
      size,
      rounded,
      loading = false,
      icon,
      tooltip,
      disabled,
      onMouseEnter,
      onMouseLeave,
      children,
      ...props
    },
    ref
  ) => {
    const [showTooltip, setShowTooltip] = useState(false);
    const isDisabled = disabled || loading;

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (tooltip && !isDisabled) {
        setShowTooltip(true);
      }
      onMouseEnter?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      setShowTooltip(false);
      onMouseLeave?.(e);
    };

    const renderContent = () => {
      if (loading) {
        return (
          <div className="animate-spin rounded-full border-2 border-current border-t-transparent h-4 w-4" />
        );
      }

      if (icon) {
        return icon;
      }

      return children;
    };

    return (
      <div className="relative inline-flex">
        <button
          className={cn(
            iconButtonVariants({ variant, size, rounded }),
            loading && "cursor-not-allowed",
            className
          )}
          ref={ref}
          disabled={isDisabled}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          {...props}
        >
          {renderContent()}
        </button>

        {/* Tooltip */}
        {tooltip && showTooltip && !isDisabled && (
          <div
            className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50 animate-in fade-in-0 zoom-in-95 duration-300"
            role="tooltip"
          >
            <div className="bg-gray-900 text-white text-xs font-medium px-2 py-1 rounded-md shadow-lg whitespace-nowrap">
              {tooltip}
              {/* Tooltip arrow */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                <div className="border-4 border-transparent border-t-gray-900"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

IconButton.displayName = "IconButton";

export { IconButton };
