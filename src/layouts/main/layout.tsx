import { useState, useEffect } from "react";
import { cn } from "../../utils/cn";
import Header from "./header";
import Main from "./main";
import Footer from "./footer";
// import NavHorizontal from "./nav-horizontal";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function Layout({ children, className }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position for header styling
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={cn("flex flex-col min-h-screen", className)}>
      <Header
        className={cn("transition-all duration-200", isScrolled && "shadow-sm")}
      />

      {/* <NavHorizontal /> */}

      <Main className="flex-1">{children}</Main>

      <Footer />
    </div>
  );
}
