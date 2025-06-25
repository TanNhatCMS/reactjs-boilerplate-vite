export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";
export type ContainerPadding = "none" | "sm" | "md" | "lg" | "xl";

export const containerSizes: Record<ContainerSize, string> = {
  sm: "max-w-screen-sm", // 640px
  md: "max-w-screen-md", // 768px
  lg: "max-w-screen-lg", // 1024px
  xl: "max-w-screen-xl", // 1280px
  "2xl": "max-w-screen-2xl", // 1536px
  full: "max-w-full", // 100%
};

export const containerPadding: Record<ContainerPadding, string> = {
  none: "",
  sm: "px-2", // 8px
  md: "px-4", // 16px
  lg: "px-6", // 24px
  xl: "px-8", // 32px
};

// Responsive padding variants
export const responsivePadding = {
  sm: "px-2 sm:px-4",
  md: "px-4 sm:px-6 lg:px-8",
  lg: "px-6 sm:px-8 lg:px-12",
  xl: "px-8 sm:px-12 lg:px-16",
};

// Section spacing variants
export const sectionSpacing = {
  none: "",
  sm: "py-8",
  md: "py-12",
  lg: "py-16",
  xl: "py-20",
  "2xl": "py-24",
};
