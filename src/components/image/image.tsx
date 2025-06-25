import React, {
  forwardRef,
  useState,
  useRef,
  useEffect,
  type ImgHTMLAttributes,
} from "react";
import { cn } from "../../utils/cn";

// Types
export interface ImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  src: string;
  alt: string;

  // Size variants
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";

  // Aspect ratio presets
  aspectRatio?: "square" | "video" | "portrait" | "landscape" | "wide" | "auto";

  // Custom aspect ratio (e.g., "16/9", "4/3")
  customAspectRatio?: string;

  // Loading states
  loading?: "lazy" | "eager";
  placeholder?: string; // Placeholder image URL
  fallback?: string; // Fallback image URL when error occurs

  // Effects
  blur?: boolean; // Show blur effect while loading
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  shadow?: "none" | "sm" | "md" | "lg" | "xl";

  // Overlay
  overlay?: boolean;
  overlayColor?: string;
  overlayOpacity?: number;

  // Zoom effect on hover
  zoomOnHover?: boolean;

  // Fit options
  objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down";

  // Callbacks
  onLoad?: () => void;
  onError?: () => void;
  onLoadStart?: () => void;

  // Container props
  containerClassName?: string;
  containerStyle?: React.CSSProperties;

  // Performance
  priority?: boolean; // High priority loading
  quality?: number; // Image quality (1-100)

  // Accessibility
  role?: string;
  "aria-label"?: string;

  // Animation
  fadeIn?: boolean;
  animationDuration?: number; // in ms
}

// Size variants
const sizeVariants = {
  xs: "w-8 h-8",
  sm: "w-12 h-12",
  md: "w-16 h-16",
  lg: "w-24 h-24",
  xl: "w-32 h-32",
  full: "w-full h-full",
};

// Aspect ratio variants
const aspectRatioVariants = {
  square: "aspect-square",
  video: "aspect-video", // 16:9
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[21/9]",
  auto: "aspect-auto",
};

// Rounded variants
const roundedVariants = {
  none: "",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

// Shadow variants
const shadowVariants = {
  none: "",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
};

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt,
      className,
      containerClassName,
      containerStyle,

      // Variants
      size,
      aspectRatio = "auto",
      customAspectRatio,
      rounded = "none",
      shadow = "none",

      // Loading
      loading = "lazy",
      placeholder,
      fallback = "/images/placeholder.jpg", // Default fallback
      blur = true,

      // Effects
      overlay = false,
      overlayColor = "black",
      overlayOpacity = 0.5,
      zoomOnHover = false,
      objectFit = "cover",

      // Animation
      fadeIn = true,
      animationDuration = 300,

      // Callbacks
      onLoad,
      onError,
      onLoadStart,

      // Performance
      priority = false,
      //   quality = 85,

      // Props passthrough
      style,
      role = "img",
      ...props
    },
    ref
  ) => {
    // States
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [isInView, setIsInView] = useState(!loading || priority);
    const [currentSrc, setCurrentSrc] = useState<string>("");

    // Refs
    const containerRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);

    // Intersection Observer for lazy loading
    useEffect(() => {
      if (priority || loading === "eager") {
        setIsInView(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        },
        {
          threshold: 0.1,
          rootMargin: "50px",
        }
      );

      if (containerRef.current) {
        observer.observe(containerRef.current);
      }

      return () => observer.disconnect();
    }, [loading, priority]);

    // Set source when in view
    useEffect(() => {
      if (isInView && !currentSrc) {
        setCurrentSrc(src);
      }
    }, [isInView, src, currentSrc]);

    // Handle image load
    const handleLoad = () => {
      setIsLoading(false);
      setHasError(false);
      onLoad?.();
    };

    // Handle image error
    const handleError = () => {
      setHasError(true);
      setIsLoading(false);

      if (fallback && currentSrc !== fallback) {
        setCurrentSrc(fallback);
      }

      onError?.();
    };

    // Handle load start
    const handleLoadStart = () => {
      setIsLoading(true);
      onLoadStart?.();
    };

    // Build container classes
    const containerClasses = cn(
      "relative overflow-hidden",
      size && sizeVariants[size],
      aspectRatio && aspectRatioVariants[aspectRatio],
      roundedVariants[rounded],
      shadowVariants[shadow],
      {
        "group cursor-pointer": zoomOnHover,
      },
      containerClassName
    );

    // Build image classes
    const imageClasses = cn(
      "w-full h-full object-cover transition-all duration-300",
      {
        // Object fit
        "object-contain": objectFit === "contain",
        "object-cover": objectFit === "cover",
        "object-fill": objectFit === "fill",
        "object-none": objectFit === "none",
        "object-scale-down": objectFit === "scale-down",

        // Loading states
        "opacity-0": isLoading && fadeIn,
        "opacity-100": !isLoading && fadeIn,
        "filter blur-sm": isLoading && blur,
        "filter blur-none": !isLoading,

        // Zoom effect
        "group-hover:scale-105": zoomOnHover,
        "transition-transform duration-500": zoomOnHover,
      },
      className
    );

    // Container styles
    const containerStyles: React.CSSProperties = {
      ...containerStyle,
      ...(customAspectRatio && {
        aspectRatio: customAspectRatio,
      }),
    };

    // Image styles
    const imageStyles: React.CSSProperties = {
      ...style,
      ...(fadeIn && {
        transitionDuration: `${animationDuration}ms`,
        transitionProperty: "opacity, filter",
      }),
    };

    return (
      <div
        ref={containerRef}
        className={containerClasses}
        style={containerStyles}
      >
        {/* Placeholder/Loading state */}
        {(isLoading || !isInView) && placeholder && (
          <img
            src={placeholder}
            alt=""
            className={cn(
              "absolute inset-0 w-full h-full object-cover",
              roundedVariants[rounded],
              blur && "filter blur-sm"
            )}
            aria-hidden="true"
          />
        )}

        {/* Main image */}
        {isInView && currentSrc && (
          <img
            ref={(node) => {
              if (typeof ref === "function") {
                ref(node);
              } else if (ref) {
                ref.current = node;
              }
              imgRef.current = node;
            }}
            src={currentSrc}
            alt={alt}
            className={imageClasses}
            style={imageStyles}
            loading={priority ? "eager" : "lazy"}
            role={role}
            onLoad={handleLoad}
            onError={handleError}
            onLoadStart={handleLoadStart}
            {...props}
          />
        )}

        {/* Overlay */}
        {overlay && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              backgroundColor: overlayColor,
              opacity: overlayOpacity,
            }}
          />
        )}

        {/* Loading skeleton */}
        {isLoading && !placeholder && (
          <div
            className={cn(
              "absolute inset-0 bg-gray-200 animate-pulse",
              roundedVariants[rounded]
            )}
          >
            <div className="flex items-center justify-center w-full h-full">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
              </svg>
            </div>
          </div>
        )}

        {/* Error state */}
        {hasError && !fallback && (
          <div
            className={cn(
              "absolute inset-0 bg-gray-100 flex items-center justify-center",
              roundedVariants[rounded]
            )}
          >
            <div className="text-center text-gray-400">
              <svg
                className="w-12 h-12 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
              <p className="text-sm">Failed to load image</p>
            </div>
          </div>
        )}
      </div>
    );
  }
);

Image.displayName = "Image";

export default Image;
