import { type VariantProps, cva } from "class-variance-authority";

// Image variants using CVA (Class Variance Authority)
export const imageVariants = cva(
  // Base classes
  "relative overflow-hidden transition-all duration-300",
  {
    variants: {
      // Size variants
      size: {
        xs: "w-8 h-8",
        sm: "w-12 h-12",
        md: "w-16 h-16",
        lg: "w-24 h-24",
        xl: "w-32 h-32",
        full: "w-full h-full",
      },

      // Aspect ratio variants
      aspectRatio: {
        square: "aspect-square",
        video: "aspect-video", // 16:9
        portrait: "aspect-[3/4]",
        landscape: "aspect-[4/3]",
        wide: "aspect-[21/9]",
        auto: "aspect-auto",
      },

      // Rounded variants
      rounded: {
        none: "",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
      },

      // Shadow variants
      shadow: {
        none: "",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
        "2xl": "shadow-2xl",
      },

      // Border variants
      border: {
        none: "",
        sm: "border",
        md: "border-2",
        lg: "border-4",
      },

      // Interactive states
      interactive: {
        none: "",
        hover: "hover:opacity-75 cursor-pointer",
        scale: "hover:scale-105 cursor-pointer",
        zoom: "group cursor-pointer",
      },
    },
    defaultVariants: {
      aspectRatio: "auto",
      rounded: "none",
      shadow: "none",
      border: "none",
      interactive: "none",
    },
  }
);

// Image content variants
export const imageContentVariants = cva(
  "w-full h-full transition-all duration-300",
  {
    variants: {
      // Object fit options
      objectFit: {
        contain: "object-contain",
        cover: "object-cover",
        fill: "object-fill",
        none: "object-none",
        "scale-down": "object-scale-down",
      },

      // Loading states
      loading: {
        true: "opacity-0 filter blur-sm",
        false: "opacity-100 filter blur-none",
      },

      // Animation states
      animation: {
        none: "",
        fade: "transition-opacity duration-300",
        zoom: "transition-transform duration-500 group-hover:scale-105",
        "fade-zoom": "transition-all duration-300 group-hover:scale-105",
      },
    },
    defaultVariants: {
      objectFit: "cover",
      loading: false,
      animation: "fade",
    },
  }
);

// Overlay variants
export const overlayVariants = cva(
  "absolute inset-0 transition-opacity duration-300",
  {
    variants: {
      color: {
        black: "bg-black",
        white: "bg-white",
        primary: "bg-blue-500",
        secondary: "bg-gray-500",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        error: "bg-red-500",
      },
      opacity: {
        10: "opacity-10",
        20: "opacity-20",
        30: "opacity-30",
        40: "opacity-40",
        50: "opacity-50",
        60: "opacity-60",
        70: "opacity-70",
        80: "opacity-80",
        90: "opacity-90",
      },
      visible: {
        true: "opacity-inherit",
        false: "opacity-0 pointer-events-none",
      },
    },
    defaultVariants: {
      color: "black",
      opacity: 50,
      visible: false,
    },
  }
);

// Skeleton variants
export const skeletonVariants = cva(
  "absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center",
  {
    variants: {
      rounded: {
        none: "",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
      },
      color: {
        light: "bg-gray-100",
        default: "bg-gray-200",
        dark: "bg-gray-300",
      },
    },
    defaultVariants: {
      rounded: "none",
      color: "default",
    },
  }
);

// Export types
export type ImageVariantsProps = VariantProps<typeof imageVariants>;
export type ImageContentVariantsProps = VariantProps<
  typeof imageContentVariants
>;
export type OverlayVariantsProps = VariantProps<typeof overlayVariants>;
export type SkeletonVariantsProps = VariantProps<typeof skeletonVariants>;

// Utility functions
export const getImageClasses = (props: ImageVariantsProps) => {
  return imageVariants(props);
};

export const getImageContentClasses = (props: ImageContentVariantsProps) => {
  return imageContentVariants(props);
};

export const getOverlayClasses = (props: OverlayVariantsProps) => {
  return overlayVariants(props);
};

export const getSkeletonClasses = (props: SkeletonVariantsProps) => {
  return skeletonVariants(props);
};

// Preset configurations
export const imagePresets = {
  // Avatar presets
  avatar: {
    size: "md" as const,
    aspectRatio: "square" as const,
    rounded: "full" as const,
    objectFit: "cover" as const,
  },

  // Card image presets
  cardImage: {
    aspectRatio: "video" as const,
    rounded: "lg" as const,
    shadow: "md" as const,
    objectFit: "cover" as const,
  },

  // Product image presets
  productImage: {
    aspectRatio: "square" as const,
    rounded: "md" as const,
    interactive: "zoom" as const,
    objectFit: "cover" as const,
  },

  // Hero image presets
  heroImage: {
    size: "full" as const,
    aspectRatio: "wide" as const,
    objectFit: "cover" as const,
  },

  // Thumbnail presets
  thumbnail: {
    size: "sm" as const,
    aspectRatio: "square" as const,
    rounded: "sm" as const,
    objectFit: "cover" as const,
  },
};

export type ImagePreset = keyof typeof imagePresets;
