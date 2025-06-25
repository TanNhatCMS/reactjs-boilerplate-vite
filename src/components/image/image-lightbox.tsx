import React, { useState, useEffect, useCallback } from "react";
import { Image, type ImageProps } from "./image";
import { cn } from "../../utils/cn";

interface LightboxImage extends Omit<ImageProps, "ref"> {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;

  // Navigation
  showNavigation?: boolean;
  showThumbnails?: boolean;
  showCounter?: boolean;
  showCaption?: boolean;

  // Options
  enableZoom?: boolean;
  enableKeyboard?: boolean;
  closeOnOverlayClick?: boolean;
  animationDuration?: number;

  // Styling
  className?: string;
  overlayClassName?: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  initialIndex = 0,
  isOpen,
  onClose,

  // Navigation
  showNavigation = true,
  showThumbnails = false,
  showCounter = true,
  showCaption = true,

  // Options
  enableZoom = true,
  enableKeyboard = true,
  closeOnOverlayClick = true,
  animationDuration = 300,

  // Styling
  className,
  overlayClassName,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setIsZoomed(false);
      setZoomLevel(1);
    }
  }, [isOpen, initialIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen || !enableKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          handlePrevious();
          break;
        case "ArrowRight":
          handleNext();
          break;
        case "+":
        case "=":
          handleZoomIn();
          break;
        case "-":
          handleZoomOut();
          break;
        case "0":
          handleZoomReset();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, enableKeyboard, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setIsZoomed(false);
    setZoomLevel(1);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsZoomed(false);
    setZoomLevel(1);
  }, [images.length]);

  const handleZoomIn = useCallback(() => {
    if (!enableZoom) return;
    setZoomLevel((prev) => Math.min(prev + 0.5, 3));
    setIsZoomed(true);
  }, [enableZoom]);

  const handleZoomOut = useCallback(() => {
    if (!enableZoom) return;
    const newLevel = Math.max(zoomLevel - 0.5, 1);
    setZoomLevel(newLevel);
    if (newLevel === 1) {
      setIsZoomed(false);
    }
  }, [enableZoom, zoomLevel]);

  const handleZoomReset = useCallback(() => {
    setZoomLevel(1);
    setIsZoomed(false);
  }, []);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (closeOnOverlayClick && e.target === e.currentTarget) {
        onClose();
      }
    },
    [closeOnOverlayClick, onClose]
  );

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsZoomed(false);
    setZoomLevel(1);
  }, []);

  if (!isOpen) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center",
        "bg-black/90 backdrop-blur-sm",
        overlayClassName
      )}
      onClick={handleOverlayClick}
      style={{
        animationDuration: `${animationDuration}ms`,
      }}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
        aria-label="Đóng lightbox"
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
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Main Content */}
      <div className={cn("relative w-full h-full flex flex-col", className)}>
        {/* Image Container */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div
            className={cn(
              "relative max-w-full max-h-full transition-transform duration-300",
              isZoomed && "cursor-move"
            )}
            style={{
              transform: `scale(${zoomLevel})`,
            }}
          >
            <Image
              {...currentImage}
              className="max-w-full max-h-full object-contain"
              priority={true}
              loading="eager"
              onLoad={() => setIsLoading(false)}
              onLoadStart={() => setIsLoading(true)}
            />

            {/* Loading Indicator */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
        </div>

        {/* Navigation Arrows */}
        {showNavigation && images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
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
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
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

        {/* Zoom Controls */}
        {enableZoom && (
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <button
              onClick={handleZoomIn}
              disabled={zoomLevel >= 3}
              className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors disabled:opacity-50"
              aria-label="Phóng to"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </button>

            <button
              onClick={handleZoomOut}
              disabled={zoomLevel <= 1}
              className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors disabled:opacity-50"
              aria-label="Thu nhỏ"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 12H6"
                />
              </svg>
            </button>

            {zoomLevel !== 1 && (
              <button
                onClick={handleZoomReset}
                className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors text-xs"
                aria-label="Reset zoom"
              >
                1:1
              </button>
            )}
          </div>
        )}

        {/* Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
          <div className="flex items-end justify-between">
            {/* Caption */}
            {showCaption && currentImage.caption && (
              <div className="text-white">
                <p className="text-lg font-medium">{currentImage.alt}</p>
                <p className="text-sm text-gray-300">{currentImage.caption}</p>
              </div>
            )}

            {/* Counter */}
            {showCounter && (
              <div className="text-white text-sm bg-black/50 px-3 py-1 rounded-full">
                {currentIndex + 1} / {images.length}
              </div>
            )}
          </div>
        </div>

        {/* Thumbnails */}
        {showThumbnails && images.length > 1 && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 p-4 bg-black/50 rounded-lg max-w-full overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => handleThumbnailClick(index)}
                className={cn(
                  "flex-shrink-0 relative border-2 rounded overflow-hidden",
                  index === currentIndex ? "border-white" : "border-transparent"
                )}
              >
                <Image
                  src={image.src}
                  alt={`Thumbnail ${index + 1}`}
                  size="sm"
                  aspectRatio="square"
                  className="opacity-70 hover:opacity-100 transition-opacity"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageLightbox;
