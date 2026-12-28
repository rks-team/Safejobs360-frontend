import * as React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  CirclePlus,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { SafeLogo } from "@/components/layout/Header";
import { cn } from "@/lib/utils";
import { adminPaths } from "@/routes/adminPaths";

const navItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: adminPaths.overview, icon: LayoutGrid },
  { label: "Manage Jobs", href: adminPaths.jobs, icon: BriefcaseBusiness },
  { label: "Add New Job", href: adminPaths.addJob, icon: CirclePlus },
  { label: "Manage Applications", href: adminPaths.applications, icon: FileText },
  { label: "Manage Users", href: adminPaths.users, icon: Users },
];

const notConnected = (feature: string) => toast.info(`${feature} isn't connected yet.`);

function SearchBox({ className, inputClassName }: { className?: string; inputClassName?: string }) {
  return (
    <form
      role="search"
      className={cn("relative", className)}
      onSubmit={(event) => {
        event.preventDefault();
        notConnected("Search");
      }}
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-ink/60"
      />
      <input
        type="text"
        aria-label="Search jobs, candidates, companies"
        placeholder="Search jobs, candidates, companies"
        className={cn(
          "h-[44px] text-ellipsis rounded-full border border-ink/20 bg-white pl-10 pr-4 text-[13px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand",
          inputClassName,
        )}
      />
    </form>
  );
}

const sidebarItem =
  "flex h-[44px] w-full items-center gap-3 whitespace-nowrap rounded-[12px] px-3.5 text-[14px] font-semibold transition-colors";
const sidebarItemIdle = "text-ink/75 hover:bg-white hover:text-ink";

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[232px] flex-col justify-between overflow-y-auto border-r border-ice-line bg-ice px-4 py-6 transition-[transform,visibility] duration-200 lg:visible lg:translate-x-0",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <div>
          <div className="flex items-start justify-between px-1">
            <div className="flex flex-col gap-2">
              <Link to="/" className="flex items-center gap-2.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                  <SafeLogo className="h-[27px]" />
                </span>
                <span aria-hidden="true" className="h-6 w-px bg-ice-line" />
                <span className="font-display text-[21px] font-semibold leading-none tracking-[-0.02em] text-ink">
                  Jobs<span className="text-brand-deep">360</span>
                </span>
              </Link>
              <span className="inline-flex w-fit items-center rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-white">
                Admin
              </span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink/75 hover:bg-white lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Admin navigation" className="mt-8 flex flex-col gap-1">
            {navItems.map(({ label, href, icon: Icon }) => (
              // "end": /admin/jobs/new should not also highlight Overview or Manage Jobs
              <NavLink
                key={href}
                to={href}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  cn(sidebarItem, isActive ? "bg-ink text-white" : sidebarItemIdle)
                }
              >
                <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-6 border-t border-ice-line pt-3">
          <button
            type="button"
            onClick={() => notConnected("Logout")}
            className={cn(sidebarItem, sidebarItemIdle)}
          >
            <LogOut aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

function ProfileMenu() {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Close on outside click or Escape
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const select = (feature: string) => {
    setOpen(false);
    notConnected(feature);
  };

  const itemClass =
    "block w-full px-4 py-2 text-left text-[14px] font-medium text-ink hover:bg-ice";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Account menu for Neha Sharma"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 rounded-full border border-ink/15 bg-white p-1 md:pr-3.5"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-white">
          NS
        </span>
        <span className="hidden whitespace-nowrap text-[14px] font-semibold text-ink md:inline">
          Neha Sharma
        </span>
        <ChevronDown aria-hidden="true" className="hidden h-4 w-4 text-ink/60 md:inline" />
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-2 w-44 rounded-[16px] border border-ink/15 bg-white py-1.5">
          <button type="button" className={itemClass} onClick={() => select("My Account")}>
            My Account
          </button>
          <div className="my-1 border-t border-ink/10" />
          <button type="button" className={itemClass} onClick={() => select("Logout")}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

function TopBar({ menuOpen, onOpenMenu }: { menuOpen: boolean; onOpenMenu: () => void }) {
  return (
    <header className="border-b border-ink/10 bg-white px-5 py-3.5 sm:px-8">
      <div className="flex min-h-[44px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            aria-controls="admin-sidebar"
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="whitespace-nowrap font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[24px]">
            Admin Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <SearchBox
            className="hidden md:block"
            inputClassName="md:w-[180px] lg:w-[220px] min-[1200px]:w-[310px]"
          />
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => notConnected("Notifications")}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink hover:bg-ice"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.8} />
            <span
              aria-hidden="true"
              className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-gold"
            />
          </button>
          <ProfileMenu />
        </div>
      </div>
      <SearchBox className="mt-3 md:hidden" inputClassName="w-full" />
    </header>
  );
}

/** Sidebar, top bar and footer line shared by every admin page. Pages render in <Outlet />. */
export function AdminLayout() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Close the mobile sidebar with Escape
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);
     const saved = JSON.parse(localStorage.getItem("user") || "{}");
     if(!localStorage.getItem("token")||saved.role !== "admin"){
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-5 text-center">
          <h1 className="font-display text-[28px] font-semibold text-ink">This page only for admins</h1>
          <p className="text-[16px] text-ink/65">Please log in with an admin account</p>
          <Link to="/login" className="rounded-full bg-brand px-6 py-3 text-[16px] font-semibold text-white hover:bg-brand-deep">Go to login page</Link>
        </div>
      );
     }

  return (
    <div className="min-h-screen bg-white text-ink antialiased">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-h-screen flex-col lg:ml-[232px]">
        <TopBar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />

        <main className="flex flex-1 flex-col gap-[28px] p-5 sm:p-8">
          <Outlet />

          <footer className="mt-auto border-t border-ink/10 pt-5 text-[13px] text-ink/60">
            <p>© 2026 Sodhani Academy of Fintech Enablers Ltd.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
