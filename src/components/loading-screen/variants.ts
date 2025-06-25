import { cva, type VariantProps } from "class-variance-authority";

export const loadingVariants = cva("flex items-center justify-center", {
  variants: {
    variant: {
      dots: "",
      spinner: "",
      pulse: "",
      bars: "",
      ripple: "",
      skeleton: "",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
      xl: "",
    },
    overlay: {
      true: "fixed inset-0 bg-black/20 backdrop-blur-sm z-50",
      false: "",
    },
  },
  defaultVariants: {
    variant: "spinner",
    size: "md",
    overlay: false,
  },
});

export interface LoadingScreenProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof loadingVariants> {
  text?: string;
  color?: string;
}

export interface LoaderProps {
  size: string;
  color?: string;
}
