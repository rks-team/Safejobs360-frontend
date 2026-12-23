import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Menu, X, Layers, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "Components", href: "/components" },
  ];

  // Header gains a shadow once the page is scrolled
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b border-ice-line bg-ice transition-shadow dark:border-white/10 dark:bg-midnight",
        scrolled && "shadow-header",
      )}
    >
      <div className="container relative flex h-[63px] items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-full font-display text-xl font-semibold tracking-[-0.01em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Layers className="h-4 w-4" />
          </div>
          <span>React Starter</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full bg-white p-1 text-[13px] font-semibold shadow-nav-pill ring-1 ring-slate-200 dark:bg-white/[0.06] dark:ring-white/10 md:flex xl:text-sm">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 transition-colors hover:bg-brand-deep hover:text-white xl:px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-ice text-ink dark:bg-white/10 dark:text-white"
                    : "text-foreground/65",
                )}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={`Toggle theme (Current: ${theme})`}
            title={`Toggle theme (Current: ${theme})`}
            className="border border-slate-200 bg-white dark:border-white/20 dark:bg-transparent"
          >
            {theme === "light" && <Sun className="h-4 w-4 transition-all" />}
            {theme === "dark" && <Moon className="h-4 w-4 transition-all" />}
            {theme === "system" && (
              <Laptop className="h-4 w-4 transition-all" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Mobile Menu Toggle Button */}
          <Button
            variant="secondary"
            size="icon"
            className="h-11 w-11 md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-ice-line bg-slate-50 px-5 py-4 shadow-dropdown dark:border-white/10 dark:bg-midnight md:hidden animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-ice text-ink ring-1 ring-ice-line dark:bg-white/10 dark:text-white dark:ring-white/10"
                      : "text-muted-foreground hover:bg-brand-deep hover:text-white",
                  )}
                >
                  {link.title}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
