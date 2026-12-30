import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  CalendarDays,
  ChevronDown,
  CircleX,
  Download,
  EllipsisVertical,
  Eye,
  FileText,
  Hourglass,
  MessageSquare,
  RotateCcw,
  Search,
  Star,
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

const statuses = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Rejected",
] as const;
type Status = (typeof statuses)[number];

type Remark = { author: string; date: string; text: string };

/** When a step was reached, plus an optional detail such as the interview slot */
type Step = { date: string; note?: string };

type Application = {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  job: string;
  experienceYears: number;
  appliedOn: string; // YYYY-MM-DD
  status: Status;
  history: Partial<Record<Status, Step>>;
  remarks: Remark[];
  photo?: string;
};

const jobDetails: Record<string, { company: string; ctc?: string }> = {
  "Relationship Manager, Wealth": {
    company: "Aravali Wealth Partners, Jaipur",
    ctc: "₹6–8.5 LPA",
  },
  "Credit Underwriter": { company: "Marudhara Capital Finance, Jodhpur", ctc: "₹5–7 LPA" },
  "Financial Analyst": { company: "Suvidha Asset Services, Mumbai", ctc: "₹6.5–9 LPA" },
  "Equity Dealer, NISM Certified": { company: "Dhanvriksh Broking, Ahmedabad", ctc: "₹3.6–5 LPA" },
  "Business Development Executive": { company: "Pinkcity Securities, Delhi", ctc: "₹3.5–5 LPA" },
  "Equity Research Analyst": { company: "Dhanvriksh Broking, Pune", ctc: "₹8–12 LPA" },
  "KYC Operations Analyst": { company: "Sahyadri Payments, Pune" },
  "Customer Support Executive": {
    company: "Sahyadri Payments, Bengaluru",
    ctc: "₹2.8–3.6 LPA",
  },
};

// Newest first
const sampleApplications: Application[] = [
  {
    id: 1,
    name: "Priya Nair",
    email: "priya.nair@example.com",
    phone: "+91 90000 00101",
    location: "Ahmedabad",
    job: "Equity Dealer, NISM Certified",
    experienceYears: 2,
    appliedOn: "2026-12-22",
    status: "Applied",
    history: {},
    remarks: [],
  },
  {
    id: 2,
    name: "Arjun Rathore",
    email: "a.rathore@example.com",
    phone: "+91 90000 00102",
    location: "Jaipur",
    job: "Relationship Manager, Wealth",
    experienceYears: 4,
    appliedOn: "2026-12-22",
    status: "Under Review",
    history: {},
    remarks: [],
  },
  {
    id: 3,
    name: "Sneha Kulkarni",
    email: "s.kulkarni@example.com",
    phone: "+91 90000 00103",
    location: "Pune",
    job: "KYC Operations Analyst",
    experienceYears: 3,
    appliedOn: "2026-12-21",
    status: "Shortlisted",
    history: {},
    remarks: [],
  },
  {
    id: 4,
    name: "Mohammed Faizan",
    email: "m.faizan@example.com",
    phone: "+91 90000 00104",
    location: "Jodhpur",
    job: "Credit Underwriter",
    experienceYears: 3,
    appliedOn: "2026-12-21",
    status: "Interview Scheduled",
    history: {},
    remarks: [],
  },
  {
    id: 5,
    name: "Kavya Iyer",
    email: "kavya.iyer@example.com",
    phone: "+91 90000 00105",
    location: "Chennai",
    job: "Equity Dealer, NISM Certified",
    experienceYears: 1,
    appliedOn: "2026-12-20",
    status: "Rejected",
    history: {},
    remarks: [],
  },
  {
    id: 6,
    name: "Rahul Mehta",
    email: "rahul.mehta@example.com",
    phone: "+91 98765 43210",
    location: "Jaipur",
    job: "Relationship Manager, Wealth",
    experienceYears: 3,
    appliedOn: "2026-12-18",
    status: "Interview Scheduled",
    history: {
      "Under Review": { date: "19 Dec 2026" },
      Shortlisted: { date: "20 Dec 2026" },
      "Interview Scheduled": {
        date: "21 Dec 2026",
        note: "Video call on 24 Dec 2026, 11:30 AM",
      },
    },
    remarks: [
      {
        author: "Neha Sharma",
        date: "20 Dec 2026",
        text: "Strong customer portfolio and NISM certified. Good fit for the Jaipur desk.",
      },
    ],
    photo:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBB_HMCViUyw1Vo2UUgvI4sY09MoxEVhmICPuNOkwV3z74xoAIA79-f2AZ9LjR9HwvOv8yvE9RZaZje10G5UGeb-fKISzLCRCOGbInBUpNVdr2AAlqap1lJYdxkL6nyaSlHw_aFuOx7t99PwhQU7IwX5HVxPqOgAkadwd1BaKaWoJGrHoANgzw6tMTgI2_Om3HRLtg8-iHLkEeZAjHppSvPKPDj9ob5vw6gZNszBCHgPGVcc9m--JCiGZ-S4B6SLHE",
  },
  {
    id: 7,
    name: "Nikhil Bansal",
    email: "n.bansal@example.com",
    phone: "+91 90000 00107",
    location: "Mumbai",
    job: "Financial Analyst",
    experienceYears: 4,
    appliedOn: "2026-12-17",
    status: "Under Review",
    history: {},
    remarks: [],
  },
  {
    id: 8,
    name: "Ritika Sharma",
    email: "r.sharma@example.com",
    phone: "+91 90000 00108",
    location: "Delhi",
    job: "Business Development Executive",
    experienceYears: 2,
    appliedOn: "2026-12-16",
    status: "Applied",
    history: {},
    remarks: [],
  },
  {
    id: 9,
    name: "Sandeep Reddy",
    email: "s.reddy@example.com",
    phone: "+91 90000 00109",
    location: "Hyderabad",
    job: "Equity Research Analyst",
    experienceYears: 5,
    appliedOn: "2026-12-15",
    status: "Shortlisted",
    history: {},
    remarks: [],
  },
  {
    id: 10,
    name: "Meera Joshi",
    email: "meera.joshi@example.com",
    phone: "+91 90000 00110",
    location: "Bengaluru",
    job: "Customer Support Executive",
    experienceYears: 1,
    appliedOn: "2026-12-14",
    status: "Under Review",
    history: {},
    remarks: [],
  },
];

// Placeholder shown for every candidate, as in the design, until the API returns real profiles
const sampleProfile = {
  dateOfBirth: "14 March 2000",
  education: [
    { title: "MBA, Finance", detail: "University of Rajasthan, 2023" },
    { title: "B.Com, Accounting", detail: "St. Wilfred's College, 2021" },
  ],
  experience: [
    {
      title: "Relationship Executive",
      detail: "Navkiran Small Finance Bank, Jul 2023 – Present",
    },
    { title: "Accounts Intern", detail: "Marudhara Capital Finance, Jan 2023 – Jun 2023" },
  ],
  skills: ["Retail banking", "Mutual funds", "NISM V-A", "KYC", "Cross-selling", "MS Excel"],
  resumeInfo: "248 KB, uploaded 12 Aug 2026",
};

// Applications that exist in the design's totals (8,920) but have no sample row above
const applicationsWithoutSample: Record<Status, number> = {
  Applied: 3398,
  "Under Review": 2447,
  Shortlisted: 1238,
  "Interview Scheduled": 678,
  Rejected: 1149,
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const formatNumber = (value: number) => value.toLocaleString("en-US");

/** YYYY-MM-DD as local midnight */
const parseDate = (value: string) => new Date(`${value}T00:00:00`);

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

/** Today as YYYY-MM-DD in local time, the format date inputs use */
const getTodayValue = () => {
  const today = startOfToday();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
};

const formatYears = (years: number) => `${years} ${years === 1 ? "yr" : "yrs"}`;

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
  { value: "90", label: "Last 90 days" },
];

const isWithinDays = (value: string, days: number) => {
  const oldest = startOfToday();
  oldest.setDate(oldest.getDate() - (days - 1));
  return parseDate(value) >= oldest;
};

const experienceFilters = [
  { value: "0-2", label: "0–2 years", min: 0, max: 2 },
  { value: "2-5", label: "2–5 years", min: 2, max: 5 },
  { value: "5+", label: "5+ years", min: 5, max: Infinity },
];

const emptyFilters = {
  search: "",
  job: "",
  status: "" as Status | "",
  days: "",
  experience: "",
};
type Filters = typeof emptyFilters;

/* -------------------------------------------------------------------------- */
/* Shared pieces                                                              */
/* -------------------------------------------------------------------------- */

const badgeOutline = "border border-ink/15 bg-white";

const statusStyles: Record<Status, { badge: string; dot: string }> = {
  Applied: { badge: badgeOutline, dot: "border-[1.5px] border-brand" },
  "Under Review": { badge: badgeOutline, dot: "bg-brand-deep" },
  Shortlisted: { badge: "bg-sand", dot: "bg-gold" },
  "Interview Scheduled": { badge: "bg-ice", dot: "bg-brand" },
  Rejected: { badge: badgeOutline, dot: "bg-ink/40" },
};

function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const { badge, dot } = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold text-ink",
        badge,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {status}
    </span>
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

// Same colours as the status dots
const statusColors: Record<Status, string> = {
  Applied: barColors.ink,
  "Under Review": barColors.brandDeep,
  Shortlisted: barColors.gold,
  "Interview Scheduled": barColors.brand,
  Rejected: barColors.muted,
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
    dot?: string;
    segments: Segment[];
    className: string; // borders for one column, then two, then a single row from 1200px
  }[] = [
    {
      label: "Total Applications",
      value: counts.All,
      note: "All job openings",
      icon: FileText,
      segments: statuses.map(getSegment),
      className: "border-b sm:col-span-2 min-[1200px]:col-span-1 min-[1200px]:border-b-0",
    },
    {
      label: "Pending Review",
      value: counts["Under Review"],
      note: "Under review",
      icon: Hourglass,
      dot: statusStyles["Under Review"].dot,
      segments: [getSegment("Under Review")],
      className: "border-b sm:border-r min-[1200px]:border-b-0 min-[1200px]:border-l",
    },
    {
      label: "Shortlisted",
      value: counts.Shortlisted,
      note: "Moved forward",
      icon: Star,
      dot: statusStyles.Shortlisted.dot,
      segments: [getSegment("Shortlisted")],
      className: "border-b min-[1200px]:border-b-0 min-[1200px]:border-r",
    },
    {
      label: "Interview Scheduled",
      value: counts["Interview Scheduled"],
      note: "Date confirmed",
      icon: CalendarDays,
      dot: statusStyles["Interview Scheduled"].dot,
      segments: [getSegment("Interview Scheduled")],
      className: "border-b sm:border-b-0 sm:border-r",
    },
    {
      label: "Rejected",
      value: counts.Rejected,
      note: "Not selected",
      icon: CircleX,
      dot: statusStyles.Rejected.dot,
      segments: [getSegment("Rejected")],
      className: "",
    },
  ];

  return (
    <section
      aria-label="Applications Summary"
      className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-ink/10 bg-white sm:grid-cols-2 min-[1200px]:grid-cols-5"
    >
      {cells.map(({ label, value, note, icon: Icon, dot, segments, className }) => (
        <div key={label} className={cn("border-ink/10 p-5", className)}>
          <div className="flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-ink/75">
            <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-icon" />
            {label}
          </div>
          <p className="mt-2.5 font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {formatNumber(value)}
          </p>
          <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-ink/60">
            {dot && (
              <span aria-hidden="true" className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dot)} />
            )}
            {note}
          </p>
          <SegmentBar segments={segments} total={counts.All} className="mt-3" />
        </div>
      ))}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Application rows: stacked cards, table-like grid from 1280px               */
/* -------------------------------------------------------------------------- */

const columns =
  "xl:grid xl:grid-cols-[minmax(0,1fr)_112px_152px_100px_74px_58px_70px_141px_59px] xl:gap-x-2";

type DrawerSection = "resume" | "remarks";
type ActionType = "shortlist" | "schedule" | "reject";

type RowActions = {
  onOpen: (application: Application, section?: DrawerSection) => void;
  onAction: (application: Application, type: ActionType) => void;
};

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-ice xl:h-7 xl:w-7";
const iconButtonIcon = "h-4 w-4 xl:h-3.5 xl:w-3.5";

function RowMenu({ application, onOpen, onAction }: { application: Application } & RowActions) {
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
        aria-label={`More actions for ${application.name}`}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={iconButton}
      >
        <EllipsisVertical className={iconButtonIcon} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-52 rounded-[16px] border border-ink/15 bg-white py-1.5 xl:left-auto xl:right-0">
          {renderItem("View Resume", FileText, () => onOpen(application, "resume"))}
          {renderItem("Download Resume", Download, () => notConnected("Download Resume"))}
          {divider}
          {renderItem("Shortlist Candidate", Star, () => onAction(application, "shortlist"))}
          {renderItem("Schedule Interview", CalendarDays, () => onAction(application, "schedule"))}
          {renderItem("Add Internal Remarks", MessageSquare, () => onOpen(application, "remarks"))}
          {divider}
          {renderItem(
            "Reject Application",
            CircleX,
            () => onAction(application, "reject"),
            "text-ink",
          )}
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

function ApplicationRow({ application, ...actions }: { application: Application } & RowActions) {
  return (
    <div className={cn("py-4 xl:min-h-[64px] xl:items-center xl:px-3 xl:py-2.5", columns)}>
      <div className="flex items-start justify-between gap-3 xl:contents">
        <p className="min-w-0 font-semibold text-ink">{application.name}</p>
        <div className="shrink-0 xl:order-8">
          <StatusBadge status={application.status} />
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-1 gap-y-1.5 text-ink/80 sm:grid-cols-2 sm:gap-x-4 xl:contents">
        <Detail label="Applied Job" className="xl:order-2 xl:text-[12.5px]">
          {application.job}
        </Detail>
        <Detail
          label="Email"
          className="break-all xl:order-3 xl:truncate xl:break-normal xl:text-[11.5px]"
        >
          {application.email}
        </Detail>
        <Detail label="Phone" className="whitespace-nowrap xl:order-4 xl:text-[11.5px]">
          {application.phone}
        </Detail>
        <Detail label="Location" className="whitespace-nowrap xl:order-5">
          {application.location}
        </Detail>
        <Detail label="Experience" className="whitespace-nowrap xl:order-6">
          {formatYears(application.experienceYears)}
        </Detail>
        <Detail label="Application Date" className="whitespace-nowrap xl:order-7 xl:text-[11.5px]">
          {formatDate(parseDate(application.appliedOn))}
        </Detail>
      </div>
      <div className="mt-3 flex items-center gap-[3px] xl:order-9 xl:mt-0">
        <button
          type="button"
          title="View Candidate Profile"
          aria-label={`View profile of ${application.name}`}
          onClick={() => actions.onOpen(application)}
          className={iconButton}
        >
          <Eye className={iconButtonIcon} />
        </button>
        <RowMenu application={application} {...actions} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Candidate details panel                                                    */
/* -------------------------------------------------------------------------- */

function DrawerBlock({
  title,
  aside,
  children,
  ...props
}: {
  title: string;
  aside?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className="mt-5 border-t border-ink/10 pt-5 focus:outline-none" {...props}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-display text-[16px] font-semibold tracking-[-0.02em]">{title}</h4>
        {aside && <span className="text-[12px] text-ink/60">{aside}</span>}
      </div>
      <div className="mt-3 text-[13px]">{children}</div>
    </section>
  );
}

function StatusEditor({
  status,
  onUpdate,
}: {
  status: Status;
  onUpdate: (status: Status) => void;
}) {
  const [selected, setSelected] = React.useState(status);
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-ice p-3.5">
      <span className="text-[13px] font-semibold">Application status</span>
      <div className="flex flex-wrap items-center gap-2.5">
        <Select
          aria-label="Application status"
          value={selected}
          onChange={(event) => setSelected(event.target.value as Status)}
          className="h-9 rounded-[10px] font-medium"
        >
          {statuses.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
        <button
          type="button"
          disabled={selected === status}
          onClick={() => onUpdate(selected)}
          className={cn(
            pillButton,
            primaryButton,
            "h-9 px-4 disabled:cursor-not-allowed disabled:opacity-50",
          )}
        >
          Update Status
        </button>
      </div>
    </div>
  );
}

/** The steps an application went through to reach its current status */
function getTimeline({ status, appliedOn, history }: Application) {
  const path = statuses.filter((step) => step !== "Rejected");
  const reached: Status[] =
    status === "Rejected"
      ? // Shortlist and interview are only certain when they were recorded
        [...path.filter((step, i) => i < 2 || history[step]), "Rejected"]
      : path.slice(0, path.indexOf(status) + 1);

  return reached.map((step) => {
    const { date, note }: Partial<Step> =
      step === "Applied" ? { date: formatDate(parseDate(appliedOn)) } : (history[step] ?? {});
    return { step, detail: [date, note].filter(Boolean).join(" · ") };
  });
}

function RemarkForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = React.useState("");
  return (
    <form
      className="mt-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        onAdd(text.trim());
        setText("");
      }}
    >
      <textarea
        rows={2}
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-label="Add a remark for your team"
        placeholder="Add a remark for your team"
        className={cn(controlClass, "block w-full rounded-[12px] p-3")}
      />
      <div className="mt-2 flex justify-end">
        <button
          type="submit"
          className="inline-flex h-8 items-center justify-center rounded-full bg-ink px-4 text-[12px] font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          Add Remark
        </button>
      </div>
    </form>
  );
}

const sectionId = (section: DrawerSection) => `candidate-${section}`;

function CandidateDrawer({
  open,
  application,
  section,
  onClose,
  onAction,
  onUpdateStatus,
  onAddRemark,
}: {
  open: boolean;
  application: Application | undefined;
  section?: DrawerSection;
  onClose: () => void;
  onAction: (application: Application, type: ActionType) => void;
  onUpdateStatus: (application: Application, status: Status) => void;
  onAddRemark: (application: Application, text: string) => void;
}) {
  if (!application) return null;
  const { name, job, email, phone, location, status, photo, remarks } = application;
  const { company, ctc } = jobDetails[job];
  const timeline = getTimeline(application);
  const smallButton =
    "inline-flex h-8 items-center justify-center rounded-full border border-ink/20 bg-white px-3.5 text-[12px] font-semibold text-ink transition-colors hover:bg-ice";

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPortal>
        <DialogOverlay className="bg-ink/55 backdrop-blur-none" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            const target = section && document.getElementById(sectionId(section));
            if (!target) return;
            // Opened from "View Resume" or "Add Internal Remarks": go straight to that part
            event.preventDefault();
            target.focus({ preventScroll: true });
            target.scrollIntoView({ block: "start" });
          }}
          className="fixed inset-y-0 right-0 z-50 w-full max-w-[640px] overflow-y-auto bg-white p-5 text-ink duration-200 focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:p-7"
        >
          <DialogPrimitive.Close
            aria-label="Close candidate details"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink hover:bg-ice"
          >
            <X className="h-[18px] w-[18px]" />
          </DialogPrimitive.Close>

          <div className="flex flex-wrap items-center justify-between gap-4 pr-12">
            <div className="flex min-w-0 items-center gap-4">
              {photo ? (
                <img
                  src={photo}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-full border border-ink/10 bg-ice object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ice text-[18px] font-semibold"
                >
                  {getInitials(name)}
                </span>
              )}
              <div className="min-w-0">
                <DialogTitle className="leading-tight tracking-[-0.02em]">{name}</DialogTitle>
                <p className="mt-0.5 text-[13px] text-ink/70">{job}</p>
              </div>
            </div>
            <StatusBadge status={status} className="px-3 text-[12px]" />
          </div>

          <StatusEditor
            key={`${application.id}-${status}`}
            status={status}
            onUpdate={(next) => onUpdateStatus(application, next)}
          />

          <DrawerBlock title="Personal information">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["Email", email],
                ["Phone", phone],
                ["Location", location],
                ["Date of birth", sampleProfile.dateOfBirth],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-ink/60">{label}</dt>
                  <dd className="mt-0.5 break-words font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </DrawerBlock>

          <DrawerBlock title="Applied position">
            <div className="space-y-1 text-ink/80">
              <p className="font-semibold text-ink">{job}</p>
              <p>{company}</p>
              <p>
                Applied {formatDate(parseDate(application.appliedOn))}
                {ctc && ` · ${ctc}`}
              </p>
            </div>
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
                    <p className="text-ink/70">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </DrawerBlock>
          ))}

          <DrawerBlock title="Skills">
            <div className="flex flex-wrap gap-2">
              {sampleProfile.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-ice px-3 py-1 text-[12px] font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </DrawerBlock>

          <DrawerBlock title="Resume" id={sectionId("resume")} tabIndex={-1}>
            <div className="flex flex-wrap items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-[124px] w-[96px] shrink-0 flex-col gap-1.5 rounded-[8px] border border-ink/15 bg-white p-2.5"
              >
                <p className="text-[9px] font-bold">{name}</p>
                {["w-full", "w-4/5", "w-full mt-1", "w-3/4", "w-5/6", "w-full mt-1", "w-2/3"].map(
                  (width, i) => (
                    <div key={i} className={cn("h-1 shrink-0 rounded bg-ink/15", width)} />
                  ),
                )}
              </div>
              <div className="min-w-0">
                <p className="break-words font-semibold">
                  {name.replace(/\s+/g, "_")}_Resume.pdf
                </p>
                <p className="mt-0.5 text-[12px] text-ink/60">{sampleProfile.resumeInfo}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className={smallButton}
                    onClick={() => notConnected("View Resume")}
                  >
                    View Resume
                  </button>
                  <button
                    type="button"
                    className={smallButton}
                    onClick={() => notConnected("Download Resume")}
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
          </DrawerBlock>

          <DrawerBlock title="Application timeline">
            <ol className="relative space-y-3.5 pl-5 before:absolute before:bottom-1.5 before:left-[5px] before:top-1.5 before:w-px before:bg-ink/15">
              {timeline.map(({ step, detail }) => (
                <li key={step} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-5 top-1.5 h-2.5 w-2.5 rounded-full",
                      step === status && status === "Interview Scheduled" ? "bg-brand" : "bg-ink",
                    )}
                  />
                  <p className="font-semibold">{step}</p>
                  {detail && <p className="text-[12px] text-ink/60">{detail}</p>}
                </li>
              ))}
            </ol>
          </DrawerBlock>

          <DrawerBlock
            title="Internal remarks"
            aside="Visible only to admins"
            id={sectionId("remarks")}
            tabIndex={-1}
          >
            <div className="space-y-2.5">
              {remarks.length === 0 && <p className="text-ink/60">No remarks yet.</p>}
              {remarks.map((remark, i) => (
                <div key={i} className="rounded-[12px] bg-ice p-3.5">
                  <p className="whitespace-pre-line break-words">{remark.text}</p>
                  <p className="mt-1.5 text-[12px] font-medium text-ink/60">
                    {remark.author}, {remark.date}
                  </p>
                </div>
              ))}
            </div>
            <RemarkForm key={application.id} onAdd={(text) => onAddRemark(application, text)} />
          </DrawerBlock>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-ink/10 pt-5 sm:flex-row sm:flex-wrap sm:justify-end">
            <button
              type="button"
              onClick={() => onAction(application, "reject")}
              className={cn(pillButton, outlineButton)}
            >
              Reject Application
            </button>
            <button
              type="button"
              onClick={() => onAction(application, "schedule")}
              className={cn(pillButton, outlineButton)}
            >
              Schedule Interview
            </button>
            <button
              type="button"
              onClick={() => onAction(application, "shortlist")}
              className={cn(pillButton, primaryButton)}
            >
              Shortlist Candidate
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Shortlist, schedule and reject dialogs                                     */
/* -------------------------------------------------------------------------- */

const rejectReasons = [
  "Experience does not match",
  "Salary expectation",
  "Position filled",
  "Other",
];
const interviewTimes = ["10:00 AM", "11:30 AM", "2:00 PM", "4:00 PM"];
const interviewModes = ["Video call", "In person", "Phone"];

const actionStatus: Record<ActionType, Status> = {
  shortlist: "Shortlisted",
  schedule: "Interview Scheduled",
  reject: "Rejected",
};

function DialogField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-[12px] font-semibold text-ink/75">
        {label}
      </label>
      {children}
    </div>
  );
}

function ActionDialog({
  open,
  type,
  application,
  onClose,
  onConfirm,
}: {
  open: boolean;
  type: ActionType;
  application: Application | undefined;
  onClose: () => void;
  /** note: the interview slot or the reason for rejecting */
  onConfirm: (application: Application, status: Status, note?: string) => void;
}) {
  if (!application) return null;
  const { name, job } = application;
  const fieldClass = "h-10 rounded-[10px]";

  const text = {
    shortlist: {
      title: "Shortlist this candidate?",
      description: `${name} will move to Shortlisted for ${job}.`,
      confirm: "Shortlist Candidate",
    },
    schedule: {
      title: "Schedule interview",
      description: `${name} · ${job}`,
      confirm: "Schedule Interview",
    },
    reject: {
      title: "Reject this application?",
      description: `${name} will be told that ${job} is not moving forward. You can change the status later.`,
      confirm: "Reject Application",
    },
  }[type];

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    let note: string | undefined;
    if (type === "reject") note = get("reason");
    if (type === "schedule") {
      const slot = `${get("mode")} on ${formatDate(parseDate(get("date")))}, ${get("time")}`;
      note = [slot, get("place")].filter(Boolean).join(" · ");
    }
    onConfirm(application, actionStatus[type], note);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-[440px] gap-0 rounded-[24px] bg-white text-ink sm:p-6">
        <DialogTitle className="pr-8 text-[22px] leading-tight tracking-[-0.02em]">
          {text.title}
        </DialogTitle>
        <DialogDescription
          className={cn(
            "leading-relaxed text-ink/70",
            type === "schedule" ? "mt-1 text-[13px]" : "mt-2 text-[14px]",
          )}
        >
          {text.description}
        </DialogDescription>

        <form onSubmit={submit}>
          {type === "reject" && (
            <div className="mt-4">
              <DialogField label="Reason (internal)" htmlFor="reject-reason">
                <Select id="reject-reason" name="reason" className={cn(fieldClass, "font-medium")}>
                  {rejectReasons.map((reason) => (
                    <option key={reason}>{reason}</option>
                  ))}
                </Select>
              </DialogField>
            </div>
          )}
          {type === "schedule" && (
            <div className="mt-4 space-y-3">
              <DialogField label="Date" htmlFor="interview-date">
                <input
                  id="interview-date"
                  name="date"
                  type="date"
                  required
                  min={getTodayValue()}
                  className={cn(controlClass, fieldClass, "w-full px-3")}
                />
              </DialogField>
              <DialogField label="Time" htmlFor="interview-time">
                <Select id="interview-time" name="time" className={fieldClass}>
                  {interviewTimes.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </Select>
              </DialogField>
              <DialogField label="Mode" htmlFor="interview-mode">
                <Select id="interview-mode" name="mode" className={fieldClass}>
                  {interviewModes.map((mode) => (
                    <option key={mode}>{mode}</option>
                  ))}
                </Select>
              </DialogField>
              <DialogField label="Location or link" htmlFor="interview-place">
                <input
                  id="interview-place"
                  name="place"
                  type="text"
                  placeholder="Meeting link or office address"
                  className={cn(controlClass, fieldClass, "w-full px-3")}
                />
              </DialogField>
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <DialogClose type="button" className={cn(pillButton, outlineButton)}>
              Cancel
            </DialogClose>
            <button
              type="submit"
              className={cn(
                pillButton,
                type === "reject" ? "bg-ink text-white hover:bg-ink/90" : primaryButton,
              )}
            >
              {text.confirm}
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
        Showing {range} of {formatNumber(total)} applications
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
                {item}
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
export function ManageApplications() {
  const [applications, setApplications] = React.useState(sampleApplications);
  const [filters, setFilters] = React.useState(emptyFilters);
  const [pageSize, setPageSize] = React.useState(10);
  const [requestedPage, setPage] = React.useState(1);
  // "open" is separate from the content so the text stays while a panel animates out
  const [drawer, setDrawer] = React.useState<{
    open: boolean;
    id?: number;
    section?: DrawerSection;
  }>({ open: false });
  const [action, setAction] = React.useState<{ open: boolean; id?: number; type: ActionType }>({
    open: false,
    type: "shortlist",
  });

  const counts = { All: 0 } as Record<Status | "All", number>;
  for (const status of statuses) {
    counts[status] =
      applicationsWithoutSample[status] + applications.filter((a) => a.status === status).length;
    counts.All += counts[status];
  }

  const query = filters.search.trim().toLowerCase();
  const experience = experienceFilters.find(({ value }) => value === filters.experience);
  const matches = applications.filter(
    (a) =>
      (!filters.status || a.status === filters.status) &&
      (!filters.job || a.job === filters.job) &&
      (!filters.days || isWithinDays(a.appliedOn, Number(filters.days))) &&
      (!experience ||
        (a.experienceYears >= experience.min && a.experienceYears <= experience.max)) &&
      (!query || `${a.name} ${a.email} ${a.job}`.toLowerCase().includes(query)),
  );

  // Everything except the status filter can only look through the sample rows
  const isNarrowed = Boolean(query || filters.job || filters.days || filters.experience);
  const total = isNarrowed ? matches.length : counts[filters.status || "All"];
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);

  const changeFilter = (change: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...change }));
    setPage(1);
  };

  const updateApplication = (id: number, update: (application: Application) => Application) =>
    setApplications((prev) => prev.map((item) => (item.id === id ? update(item) : item)));

  // TODO: call the admin API here. For now changes last until the page is reloaded
  const updateStatus = (application: Application, status: Status, note?: string) => {
    updateApplication(application.id, (item) => ({
      ...item,
      status,
      history: { ...item.history, [status]: { date: formatDate(new Date()), note } },
    }));
    toast.success(`${application.name} moved to ${status}.`);
  };

  const addRemark = (application: Application, text: string) =>
    updateApplication(application.id, (item) => ({
      ...item,
      remarks: [
        ...item.remarks,
        { author: "Neha Sharma", date: formatDate(new Date()), text },
      ],
    }));

  const openAction = (application: Application, type: ActionType) =>
    setAction({ open: true, id: application.id, type });

  return (
    <>
      <section aria-label="Page Header">
        <h2 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em]">
          Manage Applications
        </h2>
        <p className="mt-1 text-[15px] text-ink/65">
          Review, evaluate and manage candidate applications across all job openings.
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

        <div className="relative w-full">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-ink/60"
          />
          <input
            type="text"
            aria-label="Search by candidate name, email or job title"
            placeholder="Search by candidate name, email or job title"
            value={filters.search}
            onChange={(event) => changeFilter({ search: event.target.value })}
            className={cn(controlClass, "h-[44px] w-full rounded-[12px] pl-10 pr-4")}
          />
        </div>

        <div className="flex flex-col gap-3 min-[1200px]:flex-row min-[1200px]:items-center">
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 min-[1200px]:grid-cols-4">
            <Select
              aria-label="Filter by job position"
              value={filters.job}
              onChange={(event) => changeFilter({ job: event.target.value })}
              className={filterSelect}
            >
              <option value="">All job positions</option>
              {Object.keys(jobDetails).map((job) => (
                <option key={job}>{job}</option>
              ))}
            </Select>
            <Select
              aria-label="Filter by status"
              value={filters.status}
              onChange={(event) => changeFilter({ status: event.target.value as Status | "" })}
              className={filterSelect}
            >
              <option value="">All statuses</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </Select>
            <Select
              aria-label="Filter by date"
              value={filters.days}
              onChange={(event) => changeFilter({ days: event.target.value })}
              className={filterSelect}
            >
              <option value="">Any date</option>
              {dateFilters.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
            <Select
              aria-label="Filter by experience"
              value={filters.experience}
              onChange={(event) => changeFilter({ experience: event.target.value })}
              className={filterSelect}
            >
              <option value="">Any experience</option>
              {experienceFilters.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <button
            type="button"
            onClick={() => changeFilter(emptyFilters)}
            className="inline-flex h-[44px] w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-2 text-[13px] font-semibold text-brand hover:text-brand-deep"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      </section>

      <section aria-label="Applications List" className="w-full">
        <div
          className={cn(
            "hidden rounded-t-[12px] bg-ice px-3 py-3 text-[11px] font-semibold leading-snug text-ink xl:items-end",
            columns,
          )}
        >
          <span>Candidate</span>
          <span>Applied Job</span>
          <span>Email</span>
          <span>Phone</span>
          <span>Location</span>
          <span className="text-[10.5px]">Experience</span>
          <span>Application Date</span>
          <span>Application Status</span>
          <span>Actions</span>
        </div>
        <div className="divide-y divide-ink/10 border-b border-ink/10 text-[13px]">
          {visible.map((application) => (
            <ApplicationRow
              key={application.id}
              application={application}
              onOpen={({ id }, section) => setDrawer({ open: true, id, section })}
              onAction={openAction}
            />
          ))}
          {visible.length === 0 && (
            <p className="px-3 py-12 text-center text-[14px] text-ink/60">
              {total === 0
                ? "No applications match these filters."
                : "These applications will appear here once the applications API is connected."}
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

      <CandidateDrawer
        open={drawer.open}
        application={applications.find(({ id }) => id === drawer.id)}
        section={drawer.section}
        onClose={() => setDrawer((prev) => ({ ...prev, open: false }))}
        onAction={openAction}
        onUpdateStatus={updateStatus}
        onAddRemark={addRemark}
      />
      <ActionDialog
        open={action.open}
        type={action.type}
        application={applications.find(({ id }) => id === action.id)}
        onClose={() => setAction((prev) => ({ ...prev, open: false }))}
        onConfirm={(application, status, note) => {
          setAction((prev) => ({ ...prev, open: false }));
          updateStatus(application, status, note);
        }}
      />
    </>
  );
}
