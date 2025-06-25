import { useState, useRef, useEffect, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
  HeartIcon,
  MenuIcon,
  X,
} from "lucide-react";
import { cn } from "../../utils/cn";
import Container from "../../components/container";
import { Button } from "../../components/button";
import { IconButton } from "../../components/icon-button";
import { AuthContext } from "../../auth/jwt";
import { useTheme } from "../../theme";
import { glassmorphism, alpha, hoverLift } from "../../theme/css";
import { getThemedShadow } from "../../theme/custom-shadows";
import { mainNavigation, userMenuItems } from "./config-navigation";
import { HEADER } from "../../config-global";

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);
  const { isDark, primaryColor } = useTheme();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Theme-aware colors
  const themeColors = {
    bg: isDark ? "rgba(9, 9, 11, 0.95)" : "rgba(255, 255, 255, 0.95)",
    border: isDark ? alpha("#ffffff", 0.1) : "hsl(var(--border))",
    text: isDark ? "#ffffff" : "#09090b",
    textSecondary: isDark ? "#a1a1aa" : "#71717a",
    hover: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)",
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        "supports-[backdrop-filter]:backdrop-blur-lg",
        className
      )}
      style={{
        height: HEADER.H_DESKTOP,
        ...glassmorphism({
          blur: 16,
          opacity: isDark ? 0.05 : 0.1,
          border: true,
          borderColor: themeColors.border,
        }),
        backgroundColor: themeColors.bg,
        borderBottom: `1px solid ${themeColors.border}`,
        boxShadow: getThemedShadow("nhe", isDark),
      }}
    >
      <Container size="2xl" className="h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className={cn(
                "flex items-center space-x-2 text-2xl font-bold transition-all duration-200",
                "hover:scale-105"
              )}
              style={{
                color: primaryColor,
                textShadow: isDark
                  ? `0 0 10px ${alpha(primaryColor, 0.3)}`
                  : "none",
                ...hoverLift,
              }}
            >
              <img
                src="/public/images/logo/logo.png"
                alt="Logo"
                className="h-8 w-8 transition-all duration-200 hover:drop-shadow-lg"
                style={{
                  filter: isDark
                    ? `drop-shadow(0 0 8px ${alpha(primaryColor, 0.6)})`
                    : "none",
                }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span>Shop</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {mainNavigation.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium",
                    "transition-all duration-200 transform hover:scale-105",
                    "backdrop-blur-sm border border-transparent",
                    isActive
                      ? "text-white shadow-lg"
                      : cn(
                          "hover:border-white/20 hover:font-bold",
                          isDark
                            ? "text-gray-300 hover:bg-white/10"
                            : "text-gray-600 hover:bg-black/5"
                        )
                  )}
                  style={{
                    backgroundColor: isActive ? primaryColor : "transparent",
                    boxShadow: isActive
                      ? `0 4px 12px ${alpha(
                          primaryColor,
                          0.4
                        )}, 0 0 0 1px ${alpha(primaryColor, 0.2)}`
                      : "none",
                    ...hoverLift,
                  }}
                >
                  <span className="transition-transform duration-200">
                    {item.icon}
                  </span>
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-8" ref={searchRef}>
            <form onSubmit={handleSearch} className="relative w-full group">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "w-full pl-4 pr-12 py-3 rounded-xl text-sm transition-all duration-300",
                  "backdrop-blur-md border focus:outline-none focus:scale-105",
                  isDark
                    ? "bg-white/10 text-white placeholder-gray-400 border-white/20"
                    : "bg-black/5 text-gray-900 placeholder-gray-500 border-black/10"
                )}
                style={{
                  ...glassmorphism({ blur: 8, opacity: 0.05 }),
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = primaryColor;
                  e.target.style.boxShadow = `0 0 0 3px ${alpha(
                    primaryColor,
                    0.1
                  )}, 0 4px 12px ${alpha(primaryColor, 0.15)}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = isDark
                    ? alpha("#ffffff", 0.2)
                    : alpha("#000000", 0.1);
                  e.target.style.boxShadow = "none";
                }}
              />
              <button
                type="submit"
                className={cn(
                  "absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg",
                  "transition-all duration-200 hover:scale-110",
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-gray-900"
                )}
                style={{ color: primaryColor }}
              >
                <SearchIcon />
              </button>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-1">
            {/* Mobile Search Button */}
            <IconButton
              variant="ghost"
              size="default"
              className={cn(
                "lg:hidden backdrop-blur-sm transition-all duration-200",
                isDark ? "hover:bg-white/10" : "hover:bg-black/5"
              )}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              style={{
                // backgroundColor: isSearchOpen
                //   ? alpha(primaryColor, 0.1)
                //   : "transparent",
                color: isSearchOpen ? primaryColor : "inherit",
                ...glassmorphism({ blur: 4, opacity: 0.05 }),
              }}
            >
              <SearchIcon />
            </IconButton>

            {/* Wishlist */}
            <IconButton
              variant="ghost"
              size="default"
              onClick={() => navigate("/wishlist")}
              tooltip="Wishlist"
              className={cn(
                "backdrop-blur-sm transition-all duration-200 hover:scale-110",
                isDark ? "hover:bg-white/10" : "hover:bg-black/5"
              )}
              style={{
                ...glassmorphism({ blur: 4, opacity: 0.05 }),
                ...hoverLift,
              }}
            >
              <HeartIcon />
            </IconButton>

            {/* Cart */}
            <div className="relative">
              <IconButton
                variant="ghost"
                size="default"
                onClick={() => navigate("/cart")}
                tooltip="Cart"
                className={cn(
                  "backdrop-blur-sm transition-all duration-200 hover:scale-110",
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                )}
                style={{
                  ...glassmorphism({ blur: 4, opacity: 0.05 }),
                  ...hoverLift,
                }}
              >
                <ShoppingCartIcon />
              </IconButton>
              {/* Cart badge */}
              <span
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs font-medium text-white rounded-full animate-pulse"
                style={{
                  backgroundColor: primaryColor,
                  boxShadow: `0 2px 8px ${alpha(
                    primaryColor,
                    0.4
                  )}, 0 0 0 2px ${isDark ? "#09090b" : "#ffffff"}`,
                }}
              >
                2
              </span>
            </div>

            {/* User Menu */}
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <IconButton
                  variant="ghost"
                  size="default"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={cn(
                    "hidden sm:flex backdrop-blur-sm transition-all duration-200 hover:scale-110",
                    isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                  )}
                  style={{
                    // backgroundColor: isUserMenuOpen
                    //   ? alpha(primaryColor, 0.1)
                    //   : "transparent",
                    color: isUserMenuOpen ? primaryColor : "inherit",
                    ...glassmorphism({ blur: 4, opacity: 0.05 }),
                    ...hoverLift,
                  }}
                >
                  <UserIcon />
                </IconButton>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div
                    className={cn(
                      "absolute right-0 mt-3 w-56 rounded-2xl py-2 z-50",
                      "animate-in fade-in-0 zoom-in-95 duration-200",
                      "border backdrop-blur-xl mt-7"
                    )}
                    style={{
                      // backgroundColor: isDark
                      //   ? alpha("#09090b", 0.95)
                      //   : alpha("#ffffff", 0.95),
                      borderColor: isDark
                        ? alpha("#ffffff", 0.1)
                        : alpha("#000000", 0.1),
                      boxShadow: getThemedShadow("vua", isDark),
                      ...glassmorphism({
                        blur: 20,
                        opacity: isDark ? 0.05 : 0.1,
                      }),
                    }}
                  >
                    <div
                      className="px-4 py-3 border-b border-opacity-10"
                      style={{ borderColor: isDark ? "#ffffff" : "#000000" }}
                    >
                      <p
                        className={cn(
                          "text-sm font-semibold ",
                          isDark ? "text-gray-300" : "text-gray-600"
                        )}
                      >
                        {(user as any)?.user_email}
                      </p>
                    </div>

                    {userMenuItems.map((item, index) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                          "flex items-center space-x-3 px-4 py-3 text-sm transition-all duration-200",
                          "hover:scale-105 hover:pl-6",
                          isDark
                            ? "text-gray-300 hover:text-white hover:bg-white/5"
                            : "text-gray-700 hover:text-gray-900 hover:bg-black/5"
                        )}
                        onClick={() => setIsUserMenuOpen(false)}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <span style={{ color: primaryColor }}>{item.icon}</span>
                        <span>{item.title}</span>
                      </Link>
                    ))}

                    <hr
                      className="my-2 border-opacity-10"
                      style={{ borderColor: isDark ? "#ffffff" : "#000000" }}
                    />

                    <button
                      onClick={handleLogout}
                      className={cn(
                        "w-full text-left flex items-center space-x-3 px-4 py-3 text-sm",
                        "transition-all duration-200 hover:scale-105 hover:pl-6",
                        "text-red-500 hover:text-red-400 hover:bg-red-500/10"
                      )}
                    >
                      <span>🚪</span>
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/auth/login")}
                  className={cn(
                    "backdrop-blur-sm transition-all duration-200 hover:scale-105",
                    isDark ? "hover:bg-white/10 text-white" : "hover:bg-black/5"
                  )}
                  style={{ ...glassmorphism({ blur: 4, opacity: 0.05 }) }}
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate("/auth/register")}
                  className="transition-all duration-200 hover:scale-105"
                  style={{
                    backgroundColor: primaryColor,
                    borderColor: primaryColor,
                    boxShadow: `0 4px 12px ${alpha(primaryColor, 0.3)}`,
                    ...hoverLift,
                  }}
                >
                  Register
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <IconButton
              variant="ghost"
              size="default"
              className={cn(
                "md:hidden backdrop-blur-sm transition-all duration-200 hover:scale-110",
                isDark ? "hover:bg-white/10" : "hover:bg-black/5"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                // backgroundColor: isMobileMenuOpen
                //   ? alpha(primaryColor, 0.1)
                //   : "transparent",
                color: isMobileMenuOpen ? primaryColor : "inherit",
                ...glassmorphism({ blur: 4, opacity: 0.05 }),
                ...hoverLift,
              }}
            >
              {isMobileMenuOpen ? <X /> : <MenuIcon />}
            </IconButton>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div
            className={cn(
              "lg:hidden py-4 border-t border-opacity-10",
              "animate-in slide-in-from-top-2 duration-300"
            )}
            style={{ borderColor: isDark ? "#ffffff" : "#000000" }}
          >
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "w-full pl-4 pr-12 py-3 rounded-xl text-sm transition-all duration-300",
                  "backdrop-blur-md border focus:outline-none focus:scale-105",
                  isDark
                    ? "bg-white/10 text-white placeholder-gray-400 border-white/20"
                    : "bg-black/5 text-gray-900 placeholder-gray-500 border-black/10"
                )}
                style={{ ...glassmorphism({ blur: 8, opacity: 0.05 }) }}
                autoFocus
              />
              <button
                type="submit"
                className={cn(
                  "absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg",
                  "transition-all duration-200 hover:scale-110",
                  isDark ? "text-gray-400 hover:text-white" : "text-gray-500"
                )}
                style={{ color: primaryColor }}
              >
                <SearchIcon />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div
            className={cn(
              "md:hidden py-4 border-t border-opacity-10",
              "animate-in slide-in-from-top-4 duration-300"
            )}
            style={{ borderColor: isDark ? "#ffffff" : "#000000" }}
          >
            <nav className="space-y-2">
              {mainNavigation.map((item, index) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium",
                      "transition-all duration-200 hover:scale-105 hover:pl-6",
                      isActive
                        ? "text-white"
                        : isDark
                          ? "text-gray-300 hover:text-white hover:bg-white/5"
                          : "text-gray-600 hover:text-gray-900 hover:bg-black/5"
                    )}
                    style={{
                      backgroundColor: isActive ? primaryColor : "transparent",
                      boxShadow: isActive
                        ? `0 4px 12px ${alpha(primaryColor, 0.3)}`
                        : "none",
                      animationDelay: `${index * 50}ms`,
                    }}
                  >
                    <span
                      style={{ color: isActive ? "#ffffff" : primaryColor }}
                    >
                      {item.icon}
                    </span>
                    <span>{item.title}</span>
                  </Link>
                );
              })}

              {/* Mobile Auth Actions */}
              {!user && (
                <div
                  className="pt-4 space-y-3 border-t border-opacity-10"
                  style={{ borderColor: isDark ? "#ffffff" : "#000000" }}
                >
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => navigate("/auth/login")}
                    className={cn(
                      "backdrop-blur-sm transition-all duration-200 hover:scale-105",
                      isDark
                        ? "border-white/20 text-white hover:bg-white/5"
                        : "border-black/20"
                    )}
                    style={{ ...glassmorphism({ blur: 4, opacity: 0.05 }) }}
                  >
                    Login
                  </Button>
                  <Button
                    fullWidth
                    onClick={() => navigate("/auth/register")}
                    className="transition-all duration-200 hover:scale-105"
                    style={{
                      backgroundColor: primaryColor,
                      borderColor: primaryColor,
                      boxShadow: `0 4px 12px ${alpha(primaryColor, 0.3)}`,
                    }}
                  >
                    Register
                  </Button>
                </div>
              )}

              {/* Mobile User Menu */}
              {user && (
                <div
                  className="pt-4 space-y-2 border-t border-opacity-10"
                  style={{ borderColor: isDark ? "#ffffff" : "#000000" }}
                >
                  <div className="px-4 py-2">
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        isDark ? "text-white" : "text-gray-900"
                      )}
                    >
                      {(user as any)?.name || (user as any)?.email}
                    </p>
                    <p
                      className={cn(
                        "text-xs opacity-70",
                        isDark ? "text-gray-300" : "text-gray-600"
                      )}
                    >
                      {(user as any)?.email}
                    </p>
                  </div>

                  {userMenuItems.map((item, index) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "flex items-center space-x-3 px-4 py-3 text-sm rounded-xl",
                        "transition-all duration-200 hover:scale-105 hover:pl-6",
                        isDark
                          ? "text-gray-300 hover:text-white hover:bg-white/5"
                          : "text-gray-700 hover:text-gray-900 hover:bg-black/5"
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span style={{ color: primaryColor }}>{item.icon}</span>
                      <span>{item.title}</span>
                    </Link>
                  ))}

                  <button
                    onClick={handleLogout}
                    className={cn(
                      "w-full text-left flex items-center space-x-3 px-4 py-3 text-sm rounded-xl",
                      "transition-all duration-200 hover:scale-105 hover:pl-6",
                      "text-red-500 hover:text-red-400 hover:bg-red-500/10"
                    )}
                  >
                    <span>🚪</span>
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
