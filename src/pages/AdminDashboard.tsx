import * as React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUp,
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  CirclePlus,
  ClipboardCheck,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Plus,
  Search,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { SafeLogo } from "@/components/layout/Header";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Sample data. TODO: replace with the admin API                              */
/* -------------------------------------------------------------------------- */

const routes = {
  overview: "/admin",
  jobs: "/admin/jobs",
  addJob: "/admin/jobs/new",
  applications: "/admin/applications",
  users: "/admin/users",
};

const navItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: routes.overview, icon: LayoutGrid },
  { label: "Manage Jobs", href: routes.jobs, icon: BriefcaseBusiness },
  { label: "Add New Job", href: routes.addJob, icon: CirclePlus },
  { label: "Manage Applications", href: routes.applications, icon: FileText },
  { label: "Manage Users", href: routes.users, icon: Users },
];

const secondaryActions: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Manage Jobs", href: routes.jobs, icon: BriefcaseBusiness },
  { label: "Review Applications", href: routes.applications, icon: FileText },
  { label: "Manage Users", href: routes.users, icon: Users },
];

// growth: % change since the end of last month
const stats: { label: string; value: number; growth: number; icon: LucideIcon }[] = [
  { label: "Total Registered Users", value: 12450, growth: 8.4, icon: Users },
  { label: "Active Jobs", value: 186, growth: 5.1, icon: BriefcaseBusiness },
  { label: "Total Applications", value: 8920, growth: 15.2, icon: FileText },
  { label: "Shortlisted Candidates", value: 1240, growth: 8, icon: ClipboardCheck },
];

type MonthValue = { month: string; value: number };

// The last month in each series is still in progress and is drawn lighter/dashed
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toSeries = (values: number[]): MonthValue[] =>
  values.map((value, i) => ({ month: months[i], value }));

const applicationTrend = toSeries([980, 1120, 1260, 1390, 1510, 1180]);
const jobPostingTrend = toSeries([38, 42, 47, 55, 61, 44]);
const registrationTrend = toSeries([820, 910, 1040, 1180, 1320, 960]);

type Status =
  | "Active"
  | "Draft"
  | "Closed"
  | "Applied"
  | "Under Review"
  | "Shortlisted"
  | "Interview Scheduled"
  | "Rejected"
  | "Complete"
  | "Resume missing"
  | "Email not verified";

const jobs: {
  title: string;
  company: string;
  department: string;
  location: string;
  applications: number;
  posted: string | null;
  status: Status;
}[] = [
  {
    title: "Relationship Manager, Wealth",
    company: "Aravali Wealth Partners",
    department: "Private Clients",
    location: "Jaipur",
    applications: 64,
    posted: "21 Dec 2026",
    status: "Active",
  },
  {
    title: "Credit Underwriter",
    company: "Marudhara Capital Finance",
    department: "Risk",
    location: "Jodhpur",
    applications: 38,
    posted: "20 Dec 2026",
    status: "Active",
  },
  {
    title: "Branch Operations Manager",
    company: "Navkiran Small Finance Bank",
    department: "Operations",
    location: "Lucknow",
    applications: 0,
    posted: null,
    status: "Draft",
  },
  {
    title: "Equity Dealer, NISM Certified",
    company: "Dhanvriksh Broking",
    department: "Trading Desk",
    location: "Ahmedabad",
    applications: 92,
    posted: "17 Dec 2026",
    status: "Active",
  },
  {
    title: "KYC Operations Analyst",
    company: "Sahyadri Payments",
    department: "Compliance",
    location: "Pune",
    applications: 117,
    posted: "12 Dec 2026",
    status: "Closed",
  },
];

const applications: { candidate: string; job: string; date: string; status: Status }[] = [
  {
    candidate: "Priya Nair",
    job: "Equity Dealer, NISM Certified",
    date: "22 Dec 2026",
    status: "Applied",
  },
  {
    candidate: "Arjun Rathore",
    job: "Relationship Manager, Wealth",
    date: "22 Dec 2026",
    status: "Under Review",
  },
  {
    candidate: "Sneha Kulkarni",
    job: "KYC Operations Analyst",
    date: "21 Dec 2026",
    status: "Shortlisted",
  },
  {
    candidate: "Mohammed Faizan",
    job: "Credit Underwriter",
    date: "21 Dec 2026",
    status: "Interview Scheduled",
  },
  {
    candidate: "Kavya Iyer",
    job: "Equity Dealer, NISM Certified",
    date: "20 Dec 2026",
    status: "Rejected",
  },
];

const registrations: { name: string; date: string; status: Status }[] = [
  { name: "Ananya Deshmukh", date: "22 Dec 2026", status: "Complete" },
  { name: "Rohit Choudhary", date: "22 Dec 2026", status: "Resume missing" },
  { name: "Fatima Sheikh", date: "21 Dec 2026", status: "Complete" },
  { name: "Vikram Solanki", date: "21 Dec 2026", status: "Email not verified" },
  { name: "Ishita Banerjee", date: "20 Dec 2026", status: "Complete" },
];

/* -------------------------------------------------------------------------- */
/* Shared pieces                                                              */
/* -------------------------------------------------------------------------- */

const formatNumber = (value: number) => value.toLocaleString("en-US");

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const notConnected = (feature: string) => toast.info(`${feature} isn't connected yet.`);

const badgeOutline = "border border-ink/15 bg-white";

const statusStyles: Record<Status, { badge: string; dot: string }> = {
  Active: { badge: "bg-ice", dot: "bg-brand" },
  Draft: { badge: badgeOutline, dot: "border-[1.5px] border-ink/60" },
  Closed: { badge: badgeOutline, dot: "bg-ink/40" },
  Applied: { badge: badgeOutline, dot: "border-[1.5px] border-brand-icon" },
  "Under Review": { badge: badgeOutline, dot: "bg-brand-deep" },
  Shortlisted: { badge: "bg-sand", dot: "bg-gold" },
  "Interview Scheduled": { badge: "bg-ice", dot: "bg-brand" },
  Rejected: { badge: badgeOutline, dot: "bg-ink/40" },
  Complete: { badge: "bg-ice", dot: "bg-brand" },
  "Resume missing": { badge: "bg-sand", dot: "bg-gold" },
  "Email not verified": { badge: "bg-sand", dot: "bg-gold" },
};

function StatusBadge({ status }: { status: Status }) {
  const { badge, dot } = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold text-ink",
        badge,
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {status}
    </span>
  );
}

const sectionTitle =
  "font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink";
const textLink = "font-semibold text-brand hover:underline";

function SectionHeading({
  title,
  linkLabel,
  href,
}: {
  title: string;
  linkLabel: string;
  href: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h3 className={sectionTitle}>{title}</h3>
      <Link to={href} className={cn("shrink-0 text-[13px]", textLink)}>
        {linkLabel}
      </Link>
    </div>
  );
}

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

/* -------------------------------------------------------------------------- */
/* Sidebar and top bar                                                        */
/* -------------------------------------------------------------------------- */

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
            {navItems.map(({ label, href, icon: Icon }) => {
              const isActive = href === routes.overview;
              return (
                <Link
                  key={href}
                  to={href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(sidebarItem, isActive ? "bg-ink text-white" : sidebarItemIdle)}
                >
                  <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                  {label}
                </Link>
              );
            })}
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

/* -------------------------------------------------------------------------- */
/* Statistics                                                                 */
/* -------------------------------------------------------------------------- */

// Cell borders for the 2-column layout; from 1200px the grid's divide-x takes over
const statCellBorders = [
  "sm:border-b sm:border-r min-[1200px]:border-b-0",
  "sm:border-b min-[1200px]:border-b-0",
  "sm:border-r",
  "",
];

function Statistics() {
  return (
    <section
      aria-label="Statistics"
      className="overflow-hidden rounded-[20px] border border-ink/10 bg-white"
    >
      <div className="grid grid-cols-1 divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 min-[1200px]:grid-cols-4">
        {stats.map(({ label, value, growth, icon: Icon }, i) => {
          // Share of today's total that already existed last month
          const previousShare = 100 / (1 + growth / 100);
          return (
            <div
              key={label}
              className={cn(
                "border-ink/10 p-[22px]",
                statCellBorders[i],
                i < stats.length - 1 && "min-[1200px]:border-r",
              )}
            >
              <div className="flex items-center gap-2 text-[13px] font-medium text-ink/75">
                <Icon aria-hidden="true" className="h-4 w-4 text-brand-icon" />
                {label}
              </div>
              <p className="mt-2.5 font-display text-[34px] font-semibold leading-none tracking-[-0.02em] text-ink">
                {formatNumber(value)}
              </p>
              <div className="mt-2.5 flex items-center gap-1.5 text-[12px]">
                <span className="inline-flex items-center gap-0.5 font-semibold text-sage">
                  <ArrowUp aria-label="Up" className="h-[13px] w-[13px]" />
                  {growth.toFixed(1)}%
                </span>
                <span className="text-ink/60">vs end of November</span>
              </div>
              <div
                aria-hidden="true"
                className="mt-3 flex h-1 w-full gap-[2px] overflow-hidden rounded-full"
              >
                <div className="h-full bg-brand-deep" style={{ width: `${previousShare}%` }} />
                <div className="h-full flex-1 bg-brand" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Charts: drawn twice (wide / narrow) so labels stay readable on phones      */
/* -------------------------------------------------------------------------- */

const describeSeries = (title: string, data: MonthValue[]) =>
  `${title}: ${data.map((d) => `${d.month} ${formatNumber(d.value)}`).join(", ")}`;

const axisText = "fill-ink/60 text-[12px]";

const lineLayouts = {
  wide: {
    width: 520,
    height: 390,
    left: 48,
    right: 508,
    top: 20,
    bottom: 350,
    firstX: 86,
    stepX: 77,
    monthY: 374,
    tickX: 40,
    ticks: [0, 500, 1000, 1500, 2000],
    radius: 4.5,
    dotStroke: 2.5,
    labelGap: 14,
    valueText: "text-[12px]",
    className: "hidden sm:block",
  },
  narrow: {
    width: 290,
    height: 220,
    left: 40,
    right: 282,
    top: 20,
    bottom: 190,
    firstX: 56,
    stepX: 41,
    monthY: 210,
    tickX: 34,
    ticks: [0, 1000, 2000],
    radius: 4,
    dotStroke: 2,
    labelGap: 11,
    valueText: "text-[11px]",
    className: "sm:hidden",
  },
};

function LineChart({
  title,
  data,
  layout,
}: {
  title: string;
  data: MonthValue[];
  layout: keyof typeof lineLayouts;
}) {
  const l = lineLayouts[layout];
  const max = l.ticks[l.ticks.length - 1];
  const toY = (value: number) => l.bottom - (value / max) * (l.bottom - l.top);
  const points = data.map((d, i) => ({ ...d, x: l.firstX + i * l.stepX, y: toY(d.value) }));
  const [previous, current] = points.slice(-2);

  return (
    <svg
      role="img"
      aria-label={describeSeries(title, data)}
      viewBox={`0 0 ${l.width} ${l.height}`}
      className={cn("h-auto w-full overflow-visible", l.className)}
    >
      {l.ticks.map((tick) => (
        <React.Fragment key={tick}>
          <line x1={l.left} x2={l.right} y1={toY(tick)} y2={toY(tick)} className="stroke-ink/10" />
          <text x={l.tickX} y={toY(tick) + 4} textAnchor="end" className={axisText}>
            {formatNumber(tick)}
          </text>
        </React.Fragment>
      ))}
      <polyline
        points={points
          .slice(0, -1)
          .map((p) => `${p.x},${p.y}`)
          .join(" ")}
        className="fill-none stroke-brand"
        strokeWidth={2.5}
      />
      <line
        x1={previous.x}
        y1={previous.y}
        x2={current.x}
        y2={current.y}
        className="stroke-brand"
        strokeWidth={2.5}
        strokeDasharray="5 4"
      />
      {points.map((p) => (
        <React.Fragment key={p.month}>
          <circle
            cx={p.x}
            cy={p.y}
            r={l.radius}
            strokeWidth={l.dotStroke}
            className="fill-white stroke-brand"
          />
          <text
            x={p.x}
            y={p.y - l.labelGap}
            textAnchor="middle"
            strokeWidth={4}
            strokeLinejoin="round"
            className={cn("fill-ink stroke-white font-semibold [paint-order:stroke]", l.valueText)}
          >
            {formatNumber(p.value)}
          </text>
          <text x={p.x} y={l.monthY} textAnchor="middle" className={axisText}>
            {p.month}
          </text>
        </React.Fragment>
      ))}
    </svg>
  );
}

const barLayouts = {
  wide: {
    width: 420,
    height: 150,
    left: 16,
    right: 404,
    bottom: 120,
    maxBar: 78,
    firstX: 36,
    stepX: 63,
    barWidth: 28,
    labelGap: 7,
    className: "hidden sm:block",
  },
  narrow: {
    width: 290,
    height: 220,
    left: 8,
    right: 282,
    bottom: 190,
    maxBar: 130,
    firstX: 17,
    stepX: 46,
    barWidth: 26,
    labelGap: 8,
    className: "sm:hidden",
  },
};

function BarChart({
  title,
  data,
  layout,
  barClassName,
}: {
  title: string;
  data: MonthValue[];
  layout: keyof typeof barLayouts;
  barClassName: string;
}) {
  const l = barLayouts[layout];
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <svg
      role="img"
      aria-label={describeSeries(title, data)}
      viewBox={`0 0 ${l.width} ${l.height}`}
      className={cn("h-auto w-full overflow-visible", l.className)}
    >
      <line x1={l.left} x2={l.right} y1={l.bottom} y2={l.bottom} className="stroke-ink/10" />
      {data.map((d, i) => {
        const height = (d.value / max) * l.maxBar;
        const x = l.firstX + i * l.stepX;
        const centre = x + l.barWidth / 2;
        return (
          <React.Fragment key={d.month}>
            <rect
              x={x}
              y={l.bottom - height}
              width={l.barWidth}
              height={height}
              rx={4}
              fillOpacity={i === data.length - 1 ? 0.45 : 1}
              className={barClassName}
            />
            <text
              x={centre}
              y={l.bottom - height - l.labelGap}
              textAnchor="middle"
              className="fill-ink text-[12px] font-semibold"
            >
              {formatNumber(d.value)}
            </text>
            <text x={centre} y={l.bottom + 20} textAnchor="middle" className={axisText}>
              {d.month}
            </text>
          </React.Fragment>
        );
      })}
    </svg>
  );
}

function ChartCard({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-[20px] border border-ink/10 bg-white p-[22px]", className)}>
      <h4 className="text-[15px] font-semibold text-ink">{title}</h4>
      <p className="mt-0.5 text-[12px] text-ink/60">{description}</p>
      <div className="mt-3 w-full">{children}</div>
    </div>
  );
}

function Analytics() {
  return (
    <section aria-label="Analytics">
      <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h3 className={sectionTitle}>Analytics</h3>
        <p className="text-[13px] text-ink/60">
          July to December 2026. December is up to the 22nd.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 min-[1200px]:grid-cols-12">
        <ChartCard
          title="Application trends"
          description="Applications received per month"
          className="min-[1200px]:col-span-7"
        >
          <LineChart title="Application trends" data={applicationTrend} layout="wide" />
          <LineChart title="Application trends" data={applicationTrend} layout="narrow" />
        </ChartCard>
        <div className="flex flex-col gap-5 min-[1200px]:col-span-5">
          <ChartCard title="Job posting trends" description="New jobs posted per month">
            <BarChart
              title="Job posting trends"
              data={jobPostingTrend}
              layout="wide"
              barClassName="fill-brand-deep"
            />
            <BarChart
              title="Job posting trends"
              data={jobPostingTrend}
              layout="narrow"
              barClassName="fill-brand-deep"
            />
          </ChartCard>
          <ChartCard title="Candidate registrations" description="New candidates per month">
            <BarChart
              title="Candidate registrations"
              data={registrationTrend}
              layout="wide"
              barClassName="fill-ink"
            />
            <BarChart
              title="Candidate registrations"
              data={registrationTrend}
              layout="narrow"
              barClassName="fill-ink"
            />
          </ChartCard>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Lists: stacked cards on small screens, table-like grid from 1200px         */
/* -------------------------------------------------------------------------- */

const jobColumns =
  "min-[1200px]:grid min-[1200px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1.3fr)_96px_96px_110px_110px_100px] min-[1200px]:gap-3";
const applicationColumns =
  "min-[1200px]:grid min-[1200px]:grid-cols-[112px_minmax(0,1fr)_84px_142px_34px] min-[1200px]:gap-x-[10px]";

function MobileLabel({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-ink/60 min-[1200px]:hidden">{children}: </span>;
}

function RecentJobs() {
  return (
    <section aria-label="Recent Job Postings">
      <SectionHeading title="Recent Job Postings" linkLabel="Manage Jobs" href={routes.jobs} />
      <div
        className={cn(
          "hidden rounded-t-[12px] bg-ice px-4 py-3 text-[12px] font-semibold text-ink",
          jobColumns,
        )}
      >
        <span>Job Title</span>
        <span>Company / Department</span>
        <span>Location</span>
        <span>Applications</span>
        <span>Posted Date</span>
        <span>Status</span>
        <span>Actions</span>
      </div>
      <div className="divide-y divide-ink/10 border-b border-ink/10 text-[13px]">
        {jobs.map((job) => (
          <div
            key={job.title}
            className={cn(
              "py-4 min-[1200px]:min-h-[60px] min-[1200px]:items-center min-[1200px]:px-4 min-[1200px]:py-2.5",
              jobColumns,
            )}
          >
            <div className="flex items-start justify-between gap-3 min-[1200px]:contents">
              <p className="font-semibold text-ink">{job.title}</p>
              <div className="shrink-0 min-[1200px]:order-6">
                <StatusBadge status={job.status} />
              </div>
            </div>
            <div className="mt-1 min-[1200px]:order-2 min-[1200px]:mt-0">
              <p className="font-semibold text-ink">{job.company}</p>
              <p className="text-[12px] text-ink/60">{job.department}</p>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink/75 min-[1200px]:contents">
              <span className="min-[1200px]:order-3">
                <MobileLabel>Location</MobileLabel>
                {job.location}
              </span>
              <span className="min-[1200px]:order-4">
                <MobileLabel>Applications</MobileLabel>
                {job.applications}
              </span>
              <span className="min-[1200px]:order-5">
                {job.posted ? (
                  <>
                    <MobileLabel>Posted</MobileLabel>
                    {job.posted}
                  </>
                ) : (
                  "Not posted"
                )}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3 min-[1200px]:order-7 min-[1200px]:mt-0">
              <Link to={routes.jobs} aria-label={`View ${job.title}`} className={textLink}>
                View
              </Link>
              <Link to={routes.jobs} aria-label={`Edit ${job.title}`} className={textLink}>
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecentApplications() {
  return (
    <div>
      <SectionHeading
        title="Recent Applications"
        linkLabel="Review Applications"
        href={routes.applications}
      />
      <div
        className={cn(
          "hidden rounded-t-[12px] bg-ice px-3 py-3 text-[12px] font-semibold text-ink",
          applicationColumns,
        )}
      >
        <span>Candidate</span>
        <span>Applied Job</span>
        <span>Date</span>
        <span>Status</span>
        <span>Action</span>
      </div>
      <div className="divide-y divide-ink/10 border-b border-ink/10 text-[13px]">
        {applications.map((application) => (
          <div
            key={application.candidate}
            className={cn(
              "px-3 py-3.5 min-[1200px]:min-h-[60px] min-[1200px]:items-center min-[1200px]:py-2.5",
              applicationColumns,
            )}
          >
            <div className="flex items-start justify-between gap-3 min-[1200px]:contents">
              <p className="whitespace-nowrap font-semibold text-ink">{application.candidate}</p>
              <div className="shrink-0 min-[1200px]:order-4">
                <StatusBadge status={application.status} />
              </div>
            </div>
            <p className="mt-1 line-clamp-2 text-ink/75 min-[1200px]:order-2 min-[1200px]:mt-0">
              {application.job}
            </p>
            <div className="mt-2 flex items-center justify-between gap-3 min-[1200px]:contents">
              <span className="whitespace-nowrap text-ink/60 min-[1200px]:order-3">
                <MobileLabel>Date</MobileLabel>
                {application.date}
              </span>
              <Link
                to={routes.applications}
                aria-label={`View application from ${application.candidate}`}
                className={cn(textLink, "min-[1200px]:order-5")}
              >
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentRegistrations() {
  return (
    <div>
      <SectionHeading
        title="Recent User Registrations"
        linkLabel="Manage Users"
        href={routes.users}
      />
      <div className="divide-y divide-ink/10 rounded-[20px] border border-ink/10 bg-white">
        {registrations.map((user) => (
          <div key={user.name} className="flex items-center justify-between gap-3 px-3 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ice text-[12px] font-semibold text-brand-deep"
              >
                {getInitials(user.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-ink">{user.name}</p>
                <p className="text-[12px] text-ink/60">Registered {user.date}</p>
              </div>
            </div>
            <StatusBadge status={user.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export function AdminDashboard() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Close the mobile sidebar with Escape
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-white text-ink antialiased">
      <Sidebar open={menuOpen} onClose={closeMenu} />

      <div className="flex min-h-screen flex-col lg:ml-[232px]">
        <TopBar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />

        <div className="flex flex-1 flex-col gap-[28px] p-5 sm:p-8">
          <section
            aria-label="Welcome"
            className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"
          >
            <div>
              <h2 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em]">
                Welcome back, Admin!
              </h2>
              <p className="mt-1 text-[15px] text-ink/65">
                Here's what's happening across SAFEJOBS360 today.
              </p>
            </div>
            <p className="text-[13px] text-ink/65">Tuesday, 22 December 2026</p>
          </section>

          <section aria-label="Quick Actions">
            <p className="mb-2.5 text-[13px] font-semibold">Quick Actions</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={routes.addJob}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
                Add New Job
              </Link>
              {secondaryActions.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  to={href}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-ice"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-brand-icon" />
                  {label}
                </Link>
              ))}
            </div>
          </section>

          <Statistics />
          <Analytics />
          <RecentJobs />

          <section
            aria-label="Recent Activity"
            className="grid grid-cols-1 gap-6 min-[1200px]:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
          >
            <RecentApplications />
            <RecentRegistrations />
          </section>

          <footer className="mt-auto border-t border-ink/10 pt-5 text-[13px] text-ink/60">
            <p>© 2026 Sodhani Academy of Fintech Enablers Ltd.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
