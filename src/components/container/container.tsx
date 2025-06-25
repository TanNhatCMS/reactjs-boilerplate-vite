import { cn } from "../../utils/cn";
import { forwardRef } from "react";
import {
  containerSizes,
  containerPadding,
  responsivePadding,
  sectionSpacing,
} from "./variants";
import type { ContainerSize, ContainerPadding } from "./variants";

type SectionSpacing = "none" | "sm" | "md" | "lg" | "xl" | "2xl";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: ContainerSize;
  padding?: ContainerPadding;
  center?: boolean;
  fluid?: boolean;
  responsive?: boolean;
  section?: SectionSpacing;
  as?: React.ElementType;
}

const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      children,
      className,
      size = "xl",
      padding = "md",
      center = true,
      fluid = false,
      responsive = false,
      section = "none",
      as: Component = "div",
      ...props
    },
    ref
  ) => {
    const containerClasses = cn(
      // Base container classes
      fluid ? "w-full" : "container",

      // Max width based on size
      !fluid && containerSizes[size],

      // Center horizontally if requested
      center && "mx-auto",

      // Padding - responsive or static
      responsive
        ? responsivePadding[padding as keyof typeof responsivePadding] ||
            containerPadding[padding]
        : containerPadding[padding],

      // Section spacing (vertical)
      section !== "none" && sectionSpacing[section],

      // Custom className
      className
    );

    return (
      <Component ref={ref} className={containerClasses} {...props}>
        {children}
      </Component>
    );
  }
);

Container.displayName = "Container";

export default Container;
