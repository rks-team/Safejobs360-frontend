import * as React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Find Jobs", href: "/find-jobs" },
  { title: "About Us", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export function SafeLogo({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="SAFE"
      viewBox="0 0 582 628"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-auto", className)}
    >
      <path d="M2 315 L536 2 L504 182 L291 308 C225 284 120 280 2 315 Z" fill="#3A86AD" />
      <path d="M52 475 L298 332 C395 350 436 430 431 525 C335 442 190 440 52 475 Z" fill="#3A86AD" />
      <path d="M320 316 L500 208 L446 461 C430 385 392 338 320 316 Z" fill="#155892" />
      <path d="M523 200 L580 167 L493 627 C485 598 470 570 449 547 Z" fill="#3A86AD" />
      <text
        x="92"
        y="601"
        textLength="290"
        fill="#155892"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="108"
        fontStyle="italic"
        fontWeight="600"
      >
        SAFE
      </text>
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu on route change
  React.useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-ice-line bg-ice text-ink">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-[100px]">
        {/* Left: logo + wordmark */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <SafeLogo />
          <span aria-hidden="true" className="h-6 w-px bg-ink/15" />
          <span className="font-display text-[22px] font-semibold leading-none tracking-[-0.02em]">
            Jobs<span className="text-brand-deep">360</span>
          </span>
        </Link>

        {/* Centre: white pill nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center rounded-full bg-white p-1 shadow-sm md:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors lg:px-5",
                  isActive ? "bg-ice text-ink" : "text-ink/65 hover:text-ink",
                )
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        {/* Right: login + register */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-6">
          <Link
            to="/login"
            className="text-[14px] font-semibold transition-colors hover:text-brand"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-brand px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-brand-deep sm:px-5"
          >
            Register
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-b border-ice-line bg-white p-4 shadow-dropdown md:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-5 py-3 text-[14px] font-semibold transition-colors",
                  isActive ? "bg-ice text-ink" : "text-ink/65 hover:text-ink",
                )
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
