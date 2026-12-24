import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ChevronDown,
  CircleCheck,
  EllipsisVertical,
  Eye,
  FileText,
  RotateCcw,
  Search,
  Trash2,
  UserPlus,
  UserX,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { barColors, SegmentBar, type Segment } from "@/pages/admin/SegmentBar";

/* -------------------------------------------------------------------------- */
/* Sample data. TODO: replace with the admin API                              */
/* -------------------------------------------------------------------------- */

const statuses = ["Active", "Inactive", "Suspended"] as const;
type Status = (typeof statuses)[number];

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  registeredOn: string; // YYYY-MM-DD
  completion: number; // percent of the profile filled in
  status: Status;
  photo?: string;
};

// Newest first
const sampleUsers: User[] = [
  {
    id: 1,
    name: "Ananya Deshmukh",
    email: "a.deshmukh@example.com",
    phone: "+91 90000 00201",
    location: "Pune",
    registeredOn: "2026-12-22",
    completion: 100,
    status: "Active",
  },
  {
    id: 2,
    name: "Rohit Choudhary",
    email: "r.choudhary@example.com",
    phone: "+91 90000 00202",
    location: "Jaipur",
    registeredOn: "2026-12-22",
    completion: 70,
    status: "Active",
  },
  {
    id: 3,
    name: "Fatima Sheikh",
    email: "fatima.sheikh@example.com",
    phone: "+91 90000 00203",
    location: "Mumbai",
    registeredOn: "2026-12-21",
    completion: 100,
    status: "Active",
  },
  {
    id: 4,
    name: "Vikram Solanki",
    email: "v.solanki@example.com",
    phone: "+91 90000 00204",
    location: "Ahmedabad",
    registeredOn: "2026-12-21",
    completion: 55,
    status: "Inactive",
  },
  {
    id: 5,
    name: "Ishita Banerjee",
    email: "i.banerjee@example.com",
    phone: "+91 90000 00205",
    location: "Kolkata",
    registeredOn: "2026-12-20",
    completion: 100,
    status: "Active",
  },
  {
    id: 6,
    name: "Arjun Rathore",
    email: "a.rathore@example.com",
    phone: "+91 90000 00102",
    location: "Jaipur",
    registeredOn: "2026-12-14",
    completion: 90,
    status: "Active",
  },
  {
    id: 7,
    name: "Deepak Yadav",
    email: "d.yadav@example.com",
    phone: "+91 90000 00207",
    location: "Lucknow",
    registeredOn: "2026-11-09",
    completion: 40,
    status: "Suspended",
  },
  {
    id: 8,
    name: "Rahul Mehta",
    email: "rahul.mehta@example.com",
    phone: "+91 98765 43210",
    location: "Jaipur",
    registeredOn: "2026-08-10",
    completion: 80,
    status: "Active",
    photo:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBB_HMCViUyw1Vo2UUgvI4sY09MoxEVhmICPuNOkwV3z74xoAIA79-f2AZ9LjR9HwvOv8yvE9RZaZje10G5UGeb-fKISzLCRCOGbInBUpNVdr2AAlqap1lJYdxkL6nyaSlHw_aFuOx7t99PwhQU7IwX5HVxPqOgAkadwd1BaKaWoJGrHoANgzw6tMTgI2_Om3HRLtg8-iHLkEeZAjHppSvPKPDj9ob5vw6gZNszBCHgPGVcc9m--JCiGZ-S4B6SLHE",
  },
  {
    id: 9,
    name: "Mohammed Faizan",
    email: "m.faizan@example.com",
    phone: "+91 90000 00104",
    location: "Jodhpur",
    registeredOn: "2026-07-28",
    completion: 95,
    status: "Active",
  },
  {
    id: 10,
    name: "Tanvi Kapoor",
    email: "tanvi.kapoor@example.com",
    phone: "+91 90000 00210",
    location: "Indore",
    registeredOn: "2026-06-15",
    completion: 60,
    status: "Inactive",
  },
];

// Placeholder shown for every candidate, as in the design, until the API returns real profiles
const sampleProfile = {
  headline: "Relationship Executive, Retail Banking",
  dateOfBirth: "14 March 2000",
  totalExperience: "3 years 5 months",
  education: [
    { title: "MBA, Finance", detail: "University of Rajasthan, 2023" },
    { title: "B.Com, Accounting", detail: "St. Wilfred's College, 2021" },
  ],
  experience: [
    {
      title: "Relationship Executive",
      detail: "Navkiran Small Finance Bank · Jul 2023 – Present",
    },
    { title: "Accounts Intern", detail: "Marudhara Capital Finance · Jan 2023 – Jun 2023" },
  ],
  skills: [
    "Retail banking",
    "Mutual funds",
    "NISM V-A",
    "KYC",
    "Cross-selling",
    "Tally",
    "MS Excel",
  ],
  resumeInfo: "248 KB, uploaded 12 Aug 2026",
};

// Users that exist in the design's totals (12,450) but have no sample row above
const usersWithoutSample: Record<Status, number> = {
  Active: 11813,
  Inactive: 478,
  Suspended: 149,
};
const newRegistrations = 150;

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const formatNumber = (value: number) => value.toLocaleString("en-US");

/** YYYY-MM-DD as local midnight */
const parseDate = (value: string) => new Date(`${value}T00:00:00`);

const formatDate = (value: string) =>
  parseDate(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const getInitials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

const notConnected = (feature: string) => toast.info(`${feature} isn't connected yet.`);

// value: how many days back to include, today being 1
const dateFilters = [
  { value: "1", label: "Today" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "183", label: "Last 6 months" },
];

const isWithinDays = (value: string, days: number) => {
  const oldest = new Date();
  oldest.setHours(0, 0, 0, 0);
  oldest.setDate(oldest.getDate() - (days - 1));
  return parseDate(value) >= oldest;
};

const locations = [
  "Jaipur",
  "Pune",
  "Mumbai",
  "Ahmedabad",
  "Kolkata",
  "Lucknow",
  "Jodhpur",
  "Indore",
];

const emptyFilters = { search: "", status: "" as Status | "", days: "", location: "" };
type Filters = typeof emptyFilters;

/* -------------------------------------------------------------------------- */
/* Shared pieces                                                              */
/* -------------------------------------------------------------------------- */

const statusStyles: Record<Status, { badge: string; dot: string }> = {
  Active: { badge: "bg-ice", dot: "bg-brand" },
  Inactive: { badge: "border border-ink/15 bg-white", dot: "border-[1.5px] border-ink/60" },
  Suspended: { badge: "bg-sand", dot: "bg-gold" },
};

function StatusBadge({ status }: { status: Status }) {
  const { badge, dot } = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold text-ink",
        badge,
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {status}
    </span>
  );
}

function CompletionBar({ value, className }: { value: number; className: string }) {
  return (
    <SegmentBar
      segments={[{ name: "Profile completion", value, color: barColors.brand }]}
      total={100}
      showTooltip={false}
      className={cn("h-1.5", className)}
    />
  );
}

const controlClass =
  "border border-ink/20 bg-white text-[13px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

function Select({
  wrapperClassName,
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { wrapperClassName?: string }) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select
        className={cn(controlClass, "w-full appearance-none pl-3 pr-8", className)}
        {...props}
      />
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
      />
    </div>
  );
}

const pillButton =
  "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-5 text-[13px] font-semibold transition-colors";
const outlineButton = "border border-ink/20 bg-white text-ink hover:bg-ice";
const primaryButton = "bg-brand text-white hover:bg-brand-deep";

/* -------------------------------------------------------------------------- */
/* Summary                                                                    */
/* -------------------------------------------------------------------------- */

const statusColors: Record<Status, string> = {
  Active: barColors.brand,
  Inactive: barColors.muted,
  Suspended: barColors.gold,
};

function Summary({ counts }: { counts: Record<Status | "All", number> }) {
  const getSegment = (status: Status): Segment => ({
    name: status,
    value: counts[status],
    color: statusColors[status],
  });
  const cells: {
    label: string;
    value: number;
    note: string;
    icon: LucideIcon;
    segments: Segment[];
    className: string; // borders for one column, then two, then a single row from 1200px
  }[] = [
    {
      label: "Total Registered Users",
      value: counts.All,
      note: "All candidate accounts",
      icon: Users,
      segments: statuses.map(getSegment),
      className: "border-b sm:border-r min-[1200px]:border-b-0",
    },
    {
      label: "Active Users",
      value: counts.Active,
      note: "Can sign in and apply",
      icon: CircleCheck,
      segments: [getSegment("Active")],
      className: "border-b min-[1200px]:border-b-0 min-[1200px]:border-r",
    },
    {
      label: "Inactive Users",
      value: counts.Inactive,
      note: "Account switched off",
      icon: UserX,
      segments: [getSegment("Inactive")],
      className: "border-b sm:border-b-0 sm:border-r",
    },
    {
      label: "New Registrations",
      value: newRegistrations,
      note: "Joined this week",
      icon: UserPlus,
      segments: [{ name: "New", value: newRegistrations, color: barColors.brandDeep }],
      className: "",
    },
  ];

  return (
    <section
      aria-label="User Summary"
      className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-ink/10 bg-white sm:grid-cols-2 min-[1200px]:grid-cols-4"
    >
      {cells.map(({ label, value, note, icon: Icon, segments, className }) => (
        <div key={label} className={cn("border-ink/10 p-[22px]", className)}>
          <div className="flex items-center gap-2 text-[13px] font-medium text-ink/75">
            <Icon aria-hidden="true" className="h-[17px] w-[17px] shrink-0 text-brand-icon" />
            {label}
          </div>
          <p className="mt-2.5 font-display text-[34px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {formatNumber(value)}
          </p>
          <p className="mt-2.5 text-[12px] text-ink/60">{note}</p>
          <SegmentBar segments={segments} total={counts.All} className="mt-3" />
        </div>
      ))}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* User rows: stacked cards, table-like grid from 1280px                      */
/* -------------------------------------------------------------------------- */

const columns =
  "xl:grid xl:grid-cols-[minmax(0,1fr)_164px_106px_76px_78px_108px_100px_59px] xl:gap-x-2";

type RowActions = {
  onOpen: (user: User, showResume?: boolean) => void;
  onToggleStatus: (user: User) => void;
  onDelete: (user: User) => void;
};

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-ice xl:h-7 xl:w-7";
const iconButtonIcon = "h-4 w-4 xl:h-3.5 xl:w-3.5";

const getToggleLabel = (status: Status) =>
  status === "Active" ? "Deactivate Account" : "Activate Account";

function RowMenu({ user, onOpen, onToggleStatus, onDelete }: { user: User } & RowActions) {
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

  const renderItem = (label: string, Icon: LucideIcon, action: () => void, iconClass?: string) => (
    <button
      type="button"
      onClick={() => {
        setOpen(false);
        action();
      }}
      className="flex h-10 w-full items-center gap-2.5 px-4 text-left text-[13px] font-medium text-ink hover:bg-ice"
    >
      <Icon aria-hidden="true" className={cn("h-4 w-4 text-brand-icon", iconClass)} />
      {label}
    </button>
  );
  const divider = <div className="my-1 border-t border-ink/10" />;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        title="More actions"
        aria-label={`More actions for ${user.name}`}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={iconButton}
      >
        <EllipsisVertical className={iconButtonIcon} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-48 rounded-[16px] border border-ink/15 bg-white py-1.5 xl:left-auto xl:right-0">
          {renderItem("View Resume", FileText, () => onOpen(user, true))}
          {divider}
          {renderItem(
            getToggleLabel(user.status),
            user.status === "Active" ? UserX : CircleCheck,
            () => onToggleStatus(user),
          )}
          {divider}
          {renderItem("Delete Account", Trash2, () => onDelete(user), "text-ink")}
        </div>
      )}
    </div>
  );
}

function Detail({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <span className={className}>
      <span className="font-semibold text-ink/60 xl:hidden">{label}: </span>
      {children}
    </span>
  );
}

function UserRow({ user, ...actions }: { user: User } & RowActions) {
  return (
    <div className={cn("py-4 xl:min-h-[64px] xl:items-center xl:px-3 xl:py-2.5", columns)}>
      <div className="flex items-center justify-between gap-3 xl:contents">
        <div className="flex min-w-0 items-center gap-2.5">
          {user.photo ? (
            <img
              src={user.photo}
              alt=""
              className="h-9 w-9 shrink-0 rounded-full bg-ice object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ice text-[12px] font-semibold text-brand-icon"
            >
              {getInitials(user.name)}
            </span>
          )}
          <span className="min-w-0 font-semibold text-ink">{user.name}</span>
        </div>
        <div className="shrink-0 xl:order-7">
          <StatusBadge status={user.status} />
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 text-[12px] text-ink/80 sm:grid-cols-2 xl:contents">
        <Detail
          label="Email"
          className="break-all xl:order-2 xl:truncate xl:break-normal xl:text-[12px]"
        >
          {user.email}
        </Detail>
        <Detail label="Phone" className="whitespace-nowrap xl:order-3 xl:text-[12px]">
          {user.phone}
        </Detail>
        <Detail label="Location" className="whitespace-nowrap xl:order-4 xl:text-[12px]">
          {user.location}
        </Detail>
        <Detail label="Registration Date" className="whitespace-nowrap xl:order-5 xl:text-[12px]">
          {formatDate(user.registeredOn)}
        </Detail>
        <Detail
          label="Profile Completion"
          className="flex items-center gap-2 xl:order-6 xl:text-[12px]"
        >
          <CompletionBar value={user.completion} className="w-[56px] shrink-0 bg-ice-line" />
          <span className="font-semibold text-ink">{user.completion}%</span>
        </Detail>
      </div>
      <div className="mt-3 flex items-center gap-[3px] xl:order-8 xl:mt-0">
        <button
          type="button"
          title="View Profile"
          aria-label={`View profile of ${user.name}`}
          onClick={() => actions.onOpen(user)}
          className={iconButton}
        >
          <Eye className={iconButtonIcon} />
        </button>
        <RowMenu user={user} {...actions} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Candidate profile panel                                                    */
/* -------------------------------------------------------------------------- */

function DrawerBlock({
  title,
  children,
  ...props
}: { title: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className="py-5 first:pt-0 last:pb-0 focus:outline-none" {...props}>
      <h4 className="font-display text-[16px] font-semibold tracking-[-0.02em]">{title}</h4>
      <div className="mt-3 text-[13px]">{children}</div>
    </section>
  );
}

function Facts({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="text-[11px] text-ink/60">{label}</dt>
          <dd className="mt-0.5 break-words font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const resumeSectionId = "user-resume";

function UserDrawer({
  open,
  user,
  showResume,
  onClose,
  onToggleStatus,
  onDelete,
}: {
  open: boolean;
  user: User | undefined;
  showResume?: boolean;
  onClose: () => void;
} & Pick<RowActions, "onToggleStatus" | "onDelete">) {
  if (!user) return null;
  const { name, status, completion, photo } = user;
  const statLabel = "text-[11px] font-semibold text-ink/60";

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPortal>
        <DialogOverlay className="bg-ink/55 backdrop-blur-none" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            const target = showResume && document.getElementById(resumeSectionId);
            if (!target) return;
            // Opened from "View Resume": go straight to that part
            event.preventDefault();
            target.focus({ preventScroll: true });
            target.scrollIntoView({ block: "start" });
          }}
          className="fixed inset-y-0 right-0 z-50 w-full max-w-[600px] overflow-y-auto bg-white p-5 text-ink duration-200 focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:p-7"
        >
          <div className="flex items-center justify-between border-b border-ink/10 pb-4">
            <DialogTitle className="text-[20px] tracking-[-0.02em]">Candidate Profile</DialogTitle>
            <DialogPrimitive.Close
              aria-label="Close profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-ice"
            >
              <X className="h-[18px] w-[18px]" />
            </DialogPrimitive.Close>
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
            {photo ? (
              <img
                src={photo}
                alt=""
                className="h-[88px] w-[88px] shrink-0 rounded-full border border-ink/10 bg-ice object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full bg-ice text-[24px] font-semibold text-brand-icon"
              >
                {getInitials(name)}
              </span>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.02em]">
                  {name}
                </h3>
                <StatusBadge status={status} />
              </div>
              <p className="mt-1 text-[13px] text-ink/70">{sampleProfile.headline}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 rounded-[16px] bg-ice p-4 text-[13px] font-semibold sm:grid-cols-3">
            <div>
              <p className={statLabel}>Registered</p>
              <p className="mt-1">{formatDate(user.registeredOn)}</p>
            </div>
            <div>
              <p className={statLabel}>Account status</p>
              <p className="mt-1">{status}</p>
            </div>
            <div>
              <p className={statLabel}>Profile completion</p>
              <div className="mt-1 flex items-center gap-2">
                <CompletionBar value={completion} className="flex-1 bg-white" />
                {completion}%
              </div>
            </div>
          </div>

          <div className="mt-6 divide-y divide-ink/10">
            <DrawerBlock title="Personal information">
              <Facts
                items={[
                  ["Full name", name],
                  ["Date of birth", sampleProfile.dateOfBirth],
                  ["Location", user.location],
                  ["Experience", sampleProfile.totalExperience],
                ]}
              />
            </DrawerBlock>
            <DrawerBlock title="Contact details">
              <Facts
                items={[
                  ["Email", user.email],
                  ["Phone", user.phone],
                ]}
              />
            </DrawerBlock>
            {(
              [
                ["Education", sampleProfile.education],
                ["Work experience", sampleProfile.experience],
              ] as const
            ).map(([title, entries]) => (
              <DrawerBlock key={title} title={title}>
                <div className="space-y-2.5">
                  {entries.map((entry) => (
                    <div key={entry.title}>
                      <p className="font-semibold">{entry.title}</p>
                      <p className="text-[12px] text-ink/65">{entry.detail}</p>
                    </div>
                  ))}
                </div>
              </DrawerBlock>
            ))}
            <DrawerBlock title="Skills">
              <div className="flex flex-wrap gap-2">
                {sampleProfile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-ice px-3 py-1 text-[12px] font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </DrawerBlock>
            <DrawerBlock title="Resume" id={resumeSectionId} tabIndex={-1}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div
                  aria-hidden="true"
                  className="flex h-[124px] w-[96px] shrink-0 flex-col justify-between rounded-[12px] border border-ink/15 bg-white p-2.5"
                >
                  <p className="text-[8px] font-semibold">{name}</p>
                  <div className="space-y-1.5">
                    {["w-full", "w-4/5", "w-full", "w-3/4", "w-5/6"].map((width, i) => (
                      <div key={i} className={cn("h-1 rounded-full bg-ink/15", width)} />
                    ))}
                  </div>
                  <div className="h-1 w-1/2 rounded-full bg-ink/15" />
                </div>
                <div className="min-w-0">
                  <p className="break-words font-semibold">
                    {name.replace(/\s+/g, "_")}_Resume.pdf
                  </p>
                  <p className="mt-0.5 text-[12px] text-ink/65">{sampleProfile.resumeInfo}</p>
                  <button
                    type="button"
                    onClick={() => notConnected("View Resume")}
                    className={cn(pillButton, outlineButton, "mt-3 h-9 px-4 text-[12px]")}
                  >
                    View Resume
                  </button>
                </div>
              </div>
            </DrawerBlock>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-ink/10 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => onToggleStatus(user)}
              className={cn(pillButton, outlineButton)}
            >
              {getToggleLabel(status)}
            </button>
            <button
              type="button"
              onClick={() => onDelete(user)}
              className={cn(pillButton, outlineButton)}
            >
              Delete Account
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Deactivate and delete dialogs                                              */
/* -------------------------------------------------------------------------- */

const deleteWord = "DELETE";

function ConfirmDialog({
  open,
  type,
  user,
  onClose,
  onConfirm,
}: {
  open: boolean;
  type: "deactivate" | "delete";
  user: User | undefined;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [typed, setTyped] = React.useState("");
  // Ask for the word again every time the dialog opens
  React.useEffect(() => {
    if (open) setTyped("");
  }, [open]);

  if (!user) return null;
  const isDelete = type === "delete";
  const Icon = isDelete ? Trash2 : UserX;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-[440px] gap-0 rounded-[24px] bg-white text-ink sm:p-6">
        <div
          aria-hidden="true"
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full",
            isDelete ? "bg-sand text-ink" : "bg-ice text-brand-icon",
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <DialogTitle className="mt-4 text-[22px] leading-tight tracking-[-0.02em]">
          {isDelete ? "Delete this account?" : "Deactivate this account?"}
        </DialogTitle>
        <DialogDescription className="mt-2 text-[14px] leading-relaxed text-ink/70">
          {isDelete
            ? `The profile, resume and all applications of ${user.name} will be permanently removed. This cannot be undone.`
            : `${user.name} will not be able to sign in or apply, and recruiters will not see the profile. You can activate it again.`}
        </DialogDescription>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!isDelete || typed === deleteWord) onConfirm();
          }}
        >
          {isDelete && (
            <div className="mt-4">
              <label htmlFor="delete-confirm" className="block text-[12px] font-semibold">
                Type {deleteWord} to confirm
              </label>
              <input
                id="delete-confirm"
                type="text"
                autoComplete="off"
                placeholder={deleteWord}
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
                className={cn(controlClass, "mt-1.5 h-10 w-full rounded-[12px] px-3")}
              />
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <DialogClose type="button" className={cn(pillButton, outlineButton)}>
              Cancel
            </DialogClose>
            <button
              type="submit"
              disabled={isDelete && typed !== deleteWord}
              className={cn(
                pillButton,
                "disabled:cursor-not-allowed disabled:opacity-40",
                isDelete ? "bg-ink text-white enabled:hover:bg-ink/90" : primaryButton,
              )}
            >
              {isDelete ? "Delete Account" : "Deactivate Account"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                 */
/* -------------------------------------------------------------------------- */

/** Page numbers to show: first, last and those around the current page. null is a gap. */
function getPageItems(page: number, pageCount: number): (number | null)[] {
  const start = Math.max(1, Math.min(page - 1, pageCount - 2));
  const visible = [1, start, start + 1, start + 2, pageCount]
    .filter((n) => n >= 1 && n <= pageCount)
    .filter((n, i, all) => all.indexOf(n) === i);
  return visible.flatMap((n, i) => (i > 0 && n - visible[i - 1] > 1 ? [null, n] : [n]));
}

function Pagination({
  page,
  pageCount,
  pageSize,
  shown,
  total,
  onPageChange,
  onPageSizeChange,
}: {
  page: number;
  pageCount: number;
  pageSize: number;
  shown: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}) {
  const first = (page - 1) * pageSize + 1;
  const range =
    shown > 0 ? `${formatNumber(first)}–${formatNumber(first + shown - 1)}` : "0";
  const stepButton =
    "h-9 rounded-full border border-ink/15 bg-white px-3.5 text-[13px] font-semibold text-ink enabled:hover:bg-ice disabled:cursor-not-allowed disabled:text-ink/40";

  return (
    <section
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-4 text-[13px] text-ink/75"
    >
      <p aria-live="polite">
        Showing {range} of {formatNumber(total)} users
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label htmlFor="rows-per-page" className="text-ink/65">
            Rows per page
          </label>
          <Select
            id="rows-per-page"
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="h-9 rounded-[10px] font-semibold"
          >
            {[10, 25, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </Select>
        </div>
        <nav aria-label="Page navigation" className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
            className={stepButton}
          >
            Previous
          </button>
          {getPageItems(page, pageCount).map((item, i) =>
            item === null ? (
              <span key={`gap-${i}`} className="px-1.5 text-ink/50">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onPageChange(item)}
                className={cn(
                  "flex h-9 min-w-9 items-center justify-center rounded-full px-1 text-[13px] font-semibold",
                  item === page
                    ? "bg-ink text-white"
                    : "border border-ink/15 bg-white text-ink hover:bg-ice",
                )}
              >
                {formatNumber(item)}
              </button>
            ),
          )}
          <button
            type="button"
            disabled={page === pageCount}
            onClick={() => onPageChange(page + 1)}
            className={stepButton}
          >
            Next
          </button>
        </nav>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

const filterSelect = "h-[44px] rounded-[12px] font-medium";

// The sidebar, top bar and footer line come from AdminLayout
export function ManageUsers() {
  const [users, setUsers] = React.useState(sampleUsers);
  const [filters, setFilters] = React.useState(emptyFilters);
  const [pageSize, setPageSize] = React.useState(10);
  const [requestedPage, setPage] = React.useState(1);
  // "open" is separate from the content so the text stays while a panel animates out
  const [drawer, setDrawer] = React.useState<{
    open: boolean;
    id?: number;
    showResume?: boolean;
  }>({ open: false });
  const [confirm, setConfirm] = React.useState<{
    open: boolean;
    type: "deactivate" | "delete";
    user?: User;
  }>({ open: false, type: "deactivate" });

  const counts = { All: 0 } as Record<Status | "All", number>;
  for (const status of statuses) {
    counts[status] =
      usersWithoutSample[status] + users.filter((user) => user.status === status).length;
    counts.All += counts[status];
  }

  const query = filters.search.trim().toLowerCase();
  const matches = users.filter(
    (user) =>
      (!filters.status || user.status === filters.status) &&
      (!filters.location || user.location === filters.location) &&
      (!filters.days || isWithinDays(user.registeredOn, Number(filters.days))) &&
      (!query || `${user.name} ${user.email} ${user.phone}`.toLowerCase().includes(query)),
  );

  // Everything except the status filter can only look through the sample rows
  const isNarrowed = Boolean(query || filters.days || filters.location);
  const total = isNarrowed ? matches.length : counts[filters.status || "All"];
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);

  const changeFilter = (change: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...change }));
    setPage(1);
  };

  // TODO: call the admin API here. For now changes last until the page is reloaded
  const setStatus = (user: User, status: Status) => {
    setUsers((prev) => prev.map((item) => (item.id === user.id ? { ...item, status } : item)));
    toast.success(`${user.name}'s account is now ${status.toLowerCase()}.`);
  };

  const deleteUser = (user: User) => {
    setDrawer((prev) => ({ ...prev, open: false }));
    setUsers((prev) => prev.filter((item) => item.id !== user.id));
    toast.success(`${user.name}'s account was deleted.`);
  };

  // Deactivating asks first, activating does not
  const toggleStatus = (user: User) =>
    user.status === "Active"
      ? setConfirm({ open: true, type: "deactivate", user })
      : setStatus(user, "Active");
  const askDelete = (user: User) => setConfirm({ open: true, type: "delete", user });
  const closeConfirm = () => setConfirm((prev) => ({ ...prev, open: false }));

  return (
    <>
      <section aria-label="Page Header">
        <h2 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em]">
          Manage Users
        </h2>
        <p className="mt-1 text-[15px] text-ink/65">
          Manage registered candidates and monitor their account activity.
        </p>
      </section>

      <Summary counts={counts} />

      <section aria-label="Filters and Search" className="flex flex-col gap-4">
        {/* The tabs and the status dropdown control the same filter */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-ink/10">
          {(["", ...statuses] as const).map((status) => {
            const isActive = filters.status === status;
            return (
              <button
                key={status}
                type="button"
                aria-pressed={isActive}
                onClick={() => changeFilter({ status })}
                className={cn(
                  "-mb-px whitespace-nowrap border-b-2 pb-3 text-[14px] font-semibold",
                  isActive
                    ? "border-brand text-ink"
                    : "border-transparent text-ink/60 hover:text-ink",
                )}
              >
                {status || "All"}{" "}
                <span className="ml-1 text-ink/60">{formatNumber(counts[status || "All"])}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 min-[1200px]:flex-row min-[1200px]:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-ink/60"
            />
            <input
              type="text"
              aria-label="Search by name, email or phone"
              placeholder="Search by name, email or phone"
              value={filters.search}
              onChange={(event) => changeFilter({ search: event.target.value })}
              className={cn(controlClass, "h-[44px] w-full rounded-[12px] pl-10 pr-4")}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 min-[1200px]:flex min-[1200px]:shrink-0">
            <Select
              aria-label="Filter by status"
              value={filters.status}
              onChange={(event) => changeFilter({ status: event.target.value as Status | "" })}
              wrapperClassName="min-[1200px]:w-[130px]"
              className={filterSelect}
            >
              <option value="">All statuses</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </Select>
            <Select
              aria-label="Filter by registration date"
              value={filters.days}
              onChange={(event) => changeFilter({ days: event.target.value })}
              wrapperClassName="min-[1200px]:w-[186px]"
              className={filterSelect}
            >
              <option value="">Any registration date</option>
              {dateFilters.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
            <Select
              aria-label="Filter by location"
              value={filters.location}
              onChange={(event) => changeFilter({ location: event.target.value })}
              wrapperClassName="min-[1200px]:w-[140px]"
              className={filterSelect}
            >
              <option value="">All locations</option>
              {locations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </Select>
          </div>
          <button
            type="button"
            onClick={() => changeFilter(emptyFilters)}
            className="inline-flex h-[44px] w-fit shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-brand hover:text-brand-deep"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      </section>

      <section aria-label="Users List" className="w-full">
        <div
          className={cn(
            "hidden rounded-t-[12px] bg-ice px-3 py-3 text-[11px] font-semibold leading-snug text-ink xl:items-end",
            columns,
          )}
        >
          <span>Candidate</span>
          <span>Email</span>
          <span>Phone</span>
          <span>Location</span>
          <span>Registration Date</span>
          <span>Profile Completion</span>
          <span>Account Status</span>
          <span>Actions</span>
        </div>
        <div className="divide-y divide-ink/10 border-b border-ink/10 text-[13px]">
          {visible.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onOpen={({ id }, showResume) => setDrawer({ open: true, id, showResume })}
              onToggleStatus={toggleStatus}
              onDelete={askDelete}
            />
          ))}
          {visible.length === 0 && (
            <p className="px-3 py-12 text-center text-[14px] text-ink/60">
              {total === 0
                ? "No users match these filters."
                : "These users will appear here once the users API is connected."}
            </p>
          )}
        </div>
      </section>

      <Pagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        shown={visible.length}
        total={total}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
      />

      <UserDrawer
        open={drawer.open}
        user={users.find(({ id }) => id === drawer.id)}
        showResume={drawer.showResume}
        onClose={() => setDrawer((prev) => ({ ...prev, open: false }))}
        onToggleStatus={toggleStatus}
        onDelete={askDelete}
      />
      <ConfirmDialog
        open={confirm.open}
        type={confirm.type}
        user={confirm.user}
        onClose={closeConfirm}
        onConfirm={() => {
          closeConfirm();
          if (!confirm.user) return;
          if (confirm.type === "delete") deleteUser(confirm.user);
          else setStatus(confirm.user, "Inactive");
        }}
      />
    </>
  );
}
