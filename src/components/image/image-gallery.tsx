import React, { useState, useCallback } from "react";
import { Image, type ImageProps } from "./image";
import { cn } from "../../utils/cn";

interface ImageItem extends Omit<ImageProps, "ref"> {
  id: string;
  src: string;
  alt: string;
  thumbnail?: string;
}

interface ImageGalleryProps {
  images: ImageItem[];
  className?: string;

  // Layout options
  layout?: "grid" | "masonry" | "carousel" | "stack";
  columns?: 2 | 3 | 4 | 5 | 6;
  gap?: "sm" | "md" | "lg" | "xl";

  // Gallery options
  showThumbnails?: boolean;
  showNavigation?: boolean;
  showCounter?: boolean;
  autoplay?: boolean;
  autoplayInterval?: number;

  // Image options
  aspectRatio?: ImageProps["aspectRatio"];
  rounded?: ImageProps["rounded"];
  shadow?: ImageProps["shadow"];
  zoomOnHover?: boolean;

  // Callbacks
  onImageClick?: (image: ImageItem, index: number) => void;
  onImageLoad?: (image: ImageItem, index: number) => void;
  onImageError?: (image: ImageItem, index: number) => void;
}

const gapVariants = {
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
};

const columnVariants = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  className,

  // Layout
  layout = "grid",
  columns = 3,
  gap = "md",

  // Gallery options
  showThumbnails = false,
  showNavigation = false,
  showCounter = false,
  autoplay = false,
  autoplayInterval = 3000,

  // Image options
  aspectRatio = "square",
  rounded = "md",
  shadow = "sm",
  zoomOnHover = true,

  // Callbacks
  onImageClick,
  onImageLoad,
  onImageError,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay);

  // Auto-play effect
  React.useEffect(() => {
    if (!isPlaying || layout !== "carousel") return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [isPlaying, layout, images.length, autoplayInterval]);

  const handleImageClick = useCallback(
    (image: ImageItem, index: number) => {
      if (layout === "carousel") {
        setCurrentIndex(index);
      }
      onImageClick?.(image, index);
    },
    [layout, onImageClick]
  );

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsPlaying(false);
  }, []);

  // Grid Layout
  if (layout === "grid") {
    return (
      <div
        className={cn(
          "grid",
          columnVariants[columns],
          gapVariants[gap],
          className
        )}
      >
        {images.map((image, index) => (
          <div key={image.id} className="relative group">
            <Image
              {...image}
              aspectRatio={aspectRatio}
              rounded={rounded}
              shadow={shadow}
              zoomOnHover={zoomOnHover}
              className="w-full cursor-pointer"
              onClick={() => handleImageClick(image, index)}
              onLoad={() => onImageLoad?.(image, index)}
              onError={() => onImageError?.(image, index)}
            />
          </div>
        ))}
      </div>
    );
  }

  // Carousel Layout
  if (layout === "carousel") {
    const currentImage = images[currentIndex];

    return (
      <div className={cn("relative", className)}>
        {/* Main Image */}
        <div className="relative overflow-hidden">
          <Image
            {...currentImage}
            aspectRatio={aspectRatio}
            rounded={rounded}
            shadow={shadow}
            className="w-full"
            onLoad={() => onImageLoad?.(currentImage, currentIndex)}
            onError={() => onImageError?.(currentImage, currentIndex)}
          />

          {/* Navigation Arrows */}
          {showNavigation && images.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                aria-label="Ảnh trước"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                aria-label="Ảnh tiếp theo"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Counter */}
          {showCounter && (
            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {currentIndex + 1} / {images.length}
            </div>
          )}

          {/* Play/Pause Button */}
          {autoplay && (
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute bottom-4 left-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              aria-label={isPlaying ? "Tạm dừng" : "Phát"}
            >
              {isPlaying ? (
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Thumbnails */}
        {showThumbnails && images.length > 1 && (
          <div className={cn("flex mt-4 overflow-x-auto", gapVariants[gap])}>
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => handleThumbnailClick(index)}
                className={cn(
                  "flex-shrink-0 relative",
                  currentIndex === index && "ring-2 ring-blue-500"
                )}
              >
                <Image
                  src={image.thumbnail || image.src}
                  alt={`Thumbnail ${index + 1}`}
                  size="lg"
                  aspectRatio="square"
                  rounded="sm"
                  className="opacity-70 hover:opacity-100 transition-opacity"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Masonry Layout (simplified version)
  if (layout === "masonry") {
    return (
      <div
        className={cn(
          "columns-2 md:columns-3 lg:columns-4",
          gapVariants[gap],
          className
        )}
      >
        {images.map((image, index) => (
          <div key={image.id} className="break-inside-avoid mb-4">
            <Image
              {...image}
              aspectRatio="auto"
              rounded={rounded}
              shadow={shadow}
              zoomOnHover={zoomOnHover}
              className="w-full cursor-pointer"
              onClick={() => handleImageClick(image, index)}
              onLoad={() => onImageLoad?.(image, index)}
              onError={() => onImageError?.(image, index)}
            />
          </div>
        ))}
      </div>
    );
  }

  // Stack Layout
  if (layout === "stack") {
    return (
      <div className={cn("relative", className)}>
        {images.map((image, index) => (
          <div
            key={image.id}
            className={cn(
              "absolute inset-0 transition-all duration-300",
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            )}
          >
            <Image
              {...image}
              aspectRatio={aspectRatio}
              rounded={rounded}
              shadow={shadow}
              className="w-full h-full"
              onLoad={() => onImageLoad?.(image, index)}
              onError={() => onImageError?.(image, index)}
            />
          </div>
        ))}

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-colors",
                index === currentIndex ? "bg-white" : "bg-white/50"
              )}
              aria-label={`Đến ảnh ${index + 1}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default ImageGallery;
