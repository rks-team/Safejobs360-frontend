import * as React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Bell,
  Bookmark,
  ChevronDown,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  User,
  X,
  Settings,
} from "lucide-react";
import { SafeLogo } from "@/components/layout/Header";
import { cn } from "@/lib/utils";

// Sample user. Replace with the logged-in user from the API
const getUser = () =>{
  const saved = JSON.parse(localStorage.getItem("user") ||"{}");
  const fullName = saved.fullName || "User";
  return{
  firstName: fullName.split(" ")[0],
  fullName: fullName,
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBB_HMCViUyw1Vo2UUgvI4sY09MoxEVhmICPuNOkwV3z74xoAIA79-f2AZ9LjR9HwvOv8yvE9RZaZje10G5UGeb-fKISzLCRCOGbInBUpNVdr2AAlqap1lJYdxkL6nyaSlHw_aFuOx7t99PwhQU7IwX5HVxPqOgAkadwd1BaKaWoJGrHoANgzw6tMTgI2_Om3HRLtg8-iHLkEeZAjHppSvPKPDj9ob5vw6gZNszBCHgPGVcc9m--JCiGZ-S4B6SLHE",
};
}
const logout= () =>{
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

const sidebarLinks = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutGrid },
  { label: "Browse Jobs", to: "/find-jobs", icon: Search },
  { label: "My Applications", to: "/my-applications", icon: FileText },
  { label: "Saved Jobs", to: "/saved-jobs", icon: Bookmark },
  { label: "My Profile", to: "/my-profile", icon: User },
  { label: "Account Settings", to: "/account-settings", icon: Settings },
];

const sidebarItem =
  "flex h-[46px] shrink-0 items-center gap-3 rounded-full px-4 text-[14px] font-semibold transition-colors";
const sidebarItemIdle = "text-white/75 hover:bg-white/10 hover:text-white";

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
        />
      )}
      <aside
        id="dashboard-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col justify-between gap-6 overflow-y-auto bg-ink px-4 py-6 transition-[transform,visibility] duration-200 motion-reduce:transition-none lg:visible lg:translate-x-0",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between px-2">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                <SafeLogo className="h-[30px]" />
              </span>
              <span aria-hidden="true" className="h-6 w-px bg-white/20" />
              <span className="font-display text-[22px] font-semibold leading-none tracking-[-0.02em] text-white">
                Jobs<span className="text-gold-light">360</span>
              </span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 hover:bg-white/10 lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Dashboard navigation" className="mt-10 flex flex-col gap-1">
            {sidebarLinks.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(sidebarItem, isActive ? "bg-white text-ink" : sidebarItemIdle)
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn("h-5 w-5", isActive && "text-brand")}
                      strokeWidth={1.75}
                    />
                    {label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/10 pt-3">
          <Link to="/login" onClick={logout} className={cn(sidebarItem, sidebarItemIdle)}>
            <LogOut className="h-5 w-5" strokeWidth={1.75} />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
}

function ProfileMenu() {
  const user = getUser();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click or Escape
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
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

  const item = "block px-4 py-2 text-[14px] font-medium text-ink hover:bg-ice";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`Account menu for ${user.fullName}`}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-white p-1 sm:pr-3.5"
      >
        <img src={user.avatar} alt="" className="h-9 w-9 rounded-full bg-ice object-cover" />
        <span className="hidden text-[14px] font-semibold text-ink sm:inline">
          {user.fullName}
        </span>
        <ChevronDown
          className={cn(
            "hidden h-[18px] w-[18px] text-ink/60 transition-transform sm:inline",
            open && "rotate-180",
          )}
          strokeWidth={1.75}
        />
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-2 w-48 rounded-2xl border border-ink/10 bg-white py-1.5">
          <Link to="/my-profile" onClick={() => setOpen(false)} className={item}>
            My Profile
          </Link>
          <Link to="/account-settings" onClick={() => setOpen(false)} className={item}>
            Account Settings
          </Link>
          <div className="my-1 border-t border-ink/10" />
          <Link to="/login" onClick={logout} className={item}>
            Logout
          </Link>
        </div>
      )}
    </div>
  );
}

function TopBar({ menuOpen, onOpenMenu }: { menuOpen: boolean; onOpenMenu: () => void }) {
  const user = getUser();
  const now = new Date();
  const weekday = now.toLocaleDateString("en-GB", { weekday: "long" });
  const date = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex h-20 w-full items-center justify-between gap-3 border-b border-ice-line bg-ice px-5 sm:px-8">
      <div className="flex min-w-0 items-center gap-3.5">
        <button
          type="button"
          aria-label="Open menu"
          aria-controls="dashboard-sidebar"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white lg:hidden"
        >
          <Menu className="h-[22px] w-[22px]" strokeWidth={1.75} />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[26px]">
            Welcome back, {user.firstName}!
          </h1>
          <p className="mt-0.5 hidden text-[13px] text-ink/60 sm:block">
            {weekday}, {date}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-white/80"
        >
          <Bell className="h-5 w-5" strokeWidth={1.75} />
          <span
            aria-hidden="true"
            className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-gold"
          />
        </button>
        <ProfileMenu />
      </div>
    </div>
  );
}

/** Sidebar, top bar and footer line shared by every user page. Pages render in <Outlet />. */
export function UserLayout() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  // Close the mobile sidebar with Escape
  React.useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);
  if(!localStorage.getItem("token")){
    // 
    return (
      <div className="flex min-h-screen  bg-white flex-col items-center justify-center gap-4 px-5 text-center">
        <h1 className="font-display text-[28px] font-semibold text-ink">You are not logged in</h1>
        <p className="text-[16px] text-ink/65">Please log in to open your dashboard</p>
        <Link to="/login" className="rounded-full bg-brand px-6 py-3 text-[16px] font-semibold text-white hover:bg-brand-deep">Go to login page</Link>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-white text-ink">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-screen min-w-0 flex-col lg:pl-[248px]">
        <TopBar menuOpen={sidebarOpen} onOpenMenu={() => setSidebarOpen(true)} />

        <main className="flex flex-1 flex-col gap-10 px-5 py-8 sm:px-8">
          <Outlet />

          <footer className="mt-auto flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-[13px] text-ink/60 sm:flex-row sm:items-center">
            <p>© 2026 Sodhani Academy of Fintech Enablers Ltd.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-ink">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-ink">
                Terms &amp; Conditions
              </Link>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
