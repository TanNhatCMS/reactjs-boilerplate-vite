import { forwardRef } from "react";
import { cn } from "../../utils/cn";
import { HEADER } from "../../config-global";

interface MainProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

const Main = forwardRef<HTMLElement, MainProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <main
        ref={ref}
        className={cn(
          "min-h-screen bg-background",
          "flex-1 flex flex-col",
          className
        )}
        style={{
          paddingTop: HEADER.H_DESKTOP,
        }}
        {...props}
      >
        {children}
      </main>
    );
  }
);

Main.displayName = "Main";

export default Main;
