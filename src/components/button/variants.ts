import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button variant definitions sử dụng unified theme system
 * Tương thích hoàn toàn với CSS variables và Tailwind
 */

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const buttonVariants = cva(
  // Base styles - minimal, clean design với theme integration
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 card-shadow",
  {
    variants: {
      variant: {
        // Primary uses dynamic color from unified theme
        default:
          "bg-primary-500 text-white hover:bg-primary-600 focus-visible:ring-primary-500 shadow-primary",

        error:
          "bg-error-500 text-white hover:bg-error-600 focus-visible:ring-error-500 shadow-error",

        outline:
          "border border-border bg-card text-card-foreground hover:bg-muted focus-visible:ring-primary-500",

        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-ring",

        ghost:
          "hover:bg-muted hover:text-foreground focus-visible:ring-primary-500",

        link: "text-primary-600 underline-offset-4 hover:underline focus-visible:ring-primary-500",

        success:
          "bg-success-500 text-white hover:bg-success-600 focus-visible:ring-success-500 shadow-success",

        warning:
          "bg-warning-500 text-white hover:bg-warning-600 focus-visible:ring-warning-500 shadow-warning",

        info: "bg-info-500 text-white hover:bg-info-600 focus-visible:ring-info-500",
      },
      size: {
        sm: "h-8 px-3 py-1 text-xs",
        default: "h-10 px-4 py-2",
        lg: "h-12 px-6 py-3 text-base",
        xl: "h-14 px-8 py-4 text-lg",
        icon: "h-10 w-10",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      fullWidth: false,
    },
  }
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
