import { cva, type VariantProps } from "class-variance-authority";

/**
 * Icon Button variant definitions sử dụng unified theme system
 * Tương thích hoàn toàn với CSS variables và Tailwind
 */

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  loading?: boolean;
  icon?: React.ReactNode;
  tooltip?: string;
  rounded?: boolean;
}

export const iconButtonVariants = cva(
  // Base styles - minimal, clean design với theme integration
  "inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 card-shadow",
  {
    variants: {
      variant: {
        // Primary uses dynamic color from unified theme
        default:
          "bg-primary-500 text-white hover:bg-primary-600 focus-visible:ring-primary-500 shadow-primary",
        destructive:
          "bg-error-500 text-white hover:bg-error-600 focus-visible:ring-error-500 shadow-error",
        outline:
          "border border-border bg-card text-card-foreground hover:bg-muted focus-visible:ring-primary-500",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-ring",
        ghost:
          "hover:bg-muted hover:text-foreground focus-visible:ring-primary-500",
        success:
          "bg-success-500 text-white hover:bg-success-600 focus-visible:ring-success-500 shadow-success",
        warning:
          "bg-warning-500 text-white hover:bg-warning-600 focus-visible:ring-warning-500 shadow-warning",
        info: "bg-info-500 text-white hover:bg-info-600 focus-visible:ring-info-500",
      },
      size: {
        sm: "h-8 w-8 text-xs",
        default: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
        xl: "h-14 w-14 text-lg",
      },
      rounded: {
        true: "rounded-full",
        false: "rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: false,
    },
  }
);

export type IconButtonVariants = VariantProps<typeof iconButtonVariants>;
