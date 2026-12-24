import * as React from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  Archive,
  ArrowLeft,
  BriefcaseBusiness,
  Building,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleAlert,
  Clock,
  EllipsisVertical,
  ExternalLink,
  EyeOff,
  House,
  IndianRupee,
  MapPin,
  Pencil,
  Trash2,
  TrendingUp,
  Upload,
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
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { barColors, SegmentBar } from "@/pages/admin/SegmentBar";
import { adminPaths } from "@/routes/adminPaths";

/* -------------------------------------------------------------------------- */
/* Sample data. TODO: replace with the admin API                              */
/* -------------------------------------------------------------------------- */

type JobStatus = "Published" | "Draft" | "Archived" | "Closed";

type Job = {
  id: number;
  title: string;
  company: string; // "Company" or "Company / Department"
  category: string;
  employmentType: string;
  openings: string;
  description: string;
  qualifications: string;
  skills: string[];
  minExperience: string; // years, "0" is a fresher
  maxExperience: string;
  responsibilities: string; // one on each line
  location: string; // "City, State"
  workMode: string;
  minCtc: string; // rupees with Indian digit grouping: 6,00,000
  maxCtc: string;
  salaryPeriod: string;
  showSalary: boolean;
  deadline: string; // YYYY-MM-DD
  status: JobStatus;
  instructions: string;
  posted: string | null;
  updated: string;
  applications: number;
  applicationsByStatus: number[]; // same order as applicationStatuses
};

const applicationStatuses = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Rejected",
];

const categories = [
  "Wealth Management",
  "Credit & Risk",
  "Operations",
  "Trading",
  "Finance",
  "Sales",
  "Research",
  "Customer Support",
  "Insurance",
];

// Newest first
const sampleJobs: Job[] = [
  {
    id: 1,
    title: "Relationship Manager",
    company: "Aravali Wealth Partners / Private Clients",
    category: "Wealth Management",
    employmentType: "Full-time",
    openings: "2",
    description:
      "You will manage a group of existing investors and build relationships with new ones referred by the branch. Most of your time goes into understanding each client's goals and keeping their portfolio in line with them.",
    qualifications: "MBA Finance or graduate in any discipline, with NISM Series V-A",
    skills: ["Mutual Funds", "Client Relations", "Portfolio Review"],
    minExperience: "3",
    maxExperience: "5",
    responsibilities: [
      "Review client portfolios every quarter and suggest changes where goals or risk have shifted",
      "Explain mutual fund, bond and fixed income options in plain language",
      "Grow assets under management through referrals and new client meetings",
      "Keep client records, KYC and suitability notes complete and up to date",
    ].join("\n"),
    location: "Jaipur, Rajasthan",
    workMode: "On-site",
    minCtc: "6,00,000",
    maxCtc: "8,50,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-15",
    status: "Published",
    instructions:
      "Attach your latest resume and your NISM certificate. Shortlisted candidates get a call within 7 working days.",
    posted: "21 Dec 2026",
    updated: "21 Dec 2026",
    applications: 64,
    applicationsByStatus: [28, 17, 9, 4, 6],
  },
  {
    id: 2,
    title: "Credit Underwriter",
    company: "Marudhara Capital Finance",
    category: "Credit & Risk",
    employmentType: "Full-time",
    openings: "3",
    description:
      "You will review loan applications from small businesses and individuals, check their documents and income, and decide how much credit is safe to offer.",
    qualifications: "CA Inter, MBA Finance or B.Com",
    skills: ["Credit Appraisal", "Financial Statements", "Risk Assessment"],
    minExperience: "2",
    maxExperience: "4",
    responsibilities: [
      "Check income, bank statements and credit reports for each application",
      "Write a clear recommendation with limits and conditions",
      "Follow the credit policy and flag exceptions",
    ].join("\n"),
    location: "Jodhpur, Rajasthan",
    workMode: "On-site",
    minCtc: "5,00,000",
    maxCtc: "7,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-20",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "20 Dec 2026",
    updated: "20 Dec 2026",
    applications: 38,
    applicationsByStatus: [17, 10, 5, 2, 4],
  },
  {
    id: 3,
    title: "Branch Operations Manager",
    company: "Navkiran Small Finance Bank",
    category: "Operations",
    employmentType: "Full-time",
    openings: "1",
    description:
      "You will run the daily operations of the branch, from cash and account services to audits, and make sure customers are served correctly and on time.",
    qualifications: "Graduate in any discipline, JAIIB preferred",
    skills: ["Branch Operations", "Audit", "Team Management"],
    minExperience: "5",
    maxExperience: "8",
    responsibilities: [
      "Plan the daily work of the branch operations team",
      "Keep cash, vault and account records ready for audit",
      "Resolve customer complaints that reach the branch",
    ].join("\n"),
    location: "Lucknow, Uttar Pradesh",
    workMode: "On-site",
    minCtc: "7,00,000",
    maxCtc: "9,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-31",
    status: "Draft",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: null,
    updated: "21 Dec 2026",
    applications: 0,
    applicationsByStatus: [0, 0, 0, 0, 0],
  },
  {
    id: 4,
    title: "Equity Dealer, NISM Certified",
    company: "Dhanvriksh Broking",
    category: "Trading",
    employmentType: "Full-time",
    openings: "4",
    description:
      "You will place equity and derivative orders for retail clients during market hours and keep them informed about their positions and margins.",
    qualifications: "Graduate with NISM Series VIII",
    skills: ["Equity Dealing", "NISM Series VIII", "Order Management"],
    minExperience: "1",
    maxExperience: "3",
    responsibilities: [
      "Place client orders accurately on recorded lines",
      "Tell clients about margin needs and open positions",
      "Confirm all trades at the end of the day",
    ].join("\n"),
    location: "Ahmedabad, Gujarat",
    workMode: "On-site",
    minCtc: "3,60,000",
    maxCtc: "5,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-10",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "17 Dec 2026",
    updated: "17 Dec 2026",
    applications: 92,
    applicationsByStatus: [40, 24, 13, 6, 9],
  },
  {
    id: 5,
    title: "Financial Analyst",
    company: "Suvidha Asset Services",
    category: "Finance",
    employmentType: "Full-time",
    openings: "2",
    description:
      "You will prepare monthly reports, build financial models and explain to the business teams what changed in the numbers and why it matters.",
    qualifications: "MBA Finance, CA Inter or CFA Level 1",
    skills: ["Financial Modelling", "MS Excel", "Reporting"],
    minExperience: "2",
    maxExperience: "5",
    responsibilities: [
      "Prepare the monthly performance report",
      "Build and maintain budget and forecast models",
      "Explain variances to department heads",
    ].join("\n"),
    location: "Mumbai, Maharashtra",
    workMode: "On-site",
    minCtc: "6,50,000",
    maxCtc: "9,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-12",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "11 Dec 2026",
    updated: "11 Dec 2026",
    applications: 128,
    applicationsByStatus: [56, 34, 18, 8, 12],
  },
  {
    id: 6,
    title: "Business Development Executive",
    company: "Pinkcity Securities",
    category: "Sales",
    employmentType: "Full-time",
    openings: "5",
    description:
      "You will meet potential investors, explain demat and trading accounts, and help new clients through every step of opening their account.",
    qualifications: "Graduate in any discipline",
    skills: ["Sales", "Lead Generation", "Communication"],
    minExperience: "1",
    maxExperience: "3",
    responsibilities: [
      "Meet new prospects and follow up on leads",
      "Help clients complete account opening and KYC",
      "Report weekly progress against targets",
    ].join("\n"),
    location: "Delhi",
    workMode: "On-site",
    minCtc: "3,50,000",
    maxCtc: "5,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-08",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "10 Dec 2026",
    updated: "10 Dec 2026",
    applications: 76,
    applicationsByStatus: [33, 20, 11, 5, 7],
  },
  {
    id: 7,
    title: "Equity Research Analyst",
    company: "Dhanvriksh Broking",
    category: "Research",
    employmentType: "Full-time",
    openings: "1",
    description:
      "You will follow a group of listed companies, build valuation models and write research notes that the advisory team and clients can act on.",
    qualifications: "MBA Finance or CFA Level 2, with NISM Series XV",
    skills: ["Equity Research", "Valuation", "Report Writing"],
    minExperience: "3",
    maxExperience: "6",
    responsibilities: [
      "Track results and news for the companies you cover",
      "Maintain valuation models and estimates",
      "Write clear research notes and present them to the team",
    ].join("\n"),
    location: "Pune, Maharashtra",
    workMode: "On-site",
    minCtc: "8,00,000",
    maxCtc: "12,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-18",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "8 Dec 2026",
    updated: "8 Dec 2026",
    applications: 54,
    applicationsByStatus: [24, 14, 8, 3, 5],
  },
  {
    id: 8,
    title: "Customer Support Executive",
    company: "Sahyadri Payments",
    category: "Customer Support",
    employmentType: "Contract",
    openings: "6",
    description:
      "You will answer customer questions about payments and refunds by phone, chat and email, and follow each case until it is resolved.",
    qualifications: "12th pass or graduate, fluent in Hindi and English",
    skills: ["Customer Service", "Communication", "Ticketing Tools"],
    minExperience: "0",
    maxExperience: "2",
    responsibilities: [
      "Answer calls, chats and emails within the agreed time",
      "Record every case and its outcome",
      "Pass technical issues to the right team",
    ].join("\n"),
    location: "Bengaluru, Karnataka",
    workMode: "On-site",
    minCtc: "2,80,000",
    maxCtc: "3,60,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2027-01-05",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "4 Dec 2026",
    updated: "4 Dec 2026",
    applications: 143,
    applicationsByStatus: [63, 38, 20, 9, 13],
  },
  {
    id: 9,
    title: "Insurance Advisor, Health & Life",
    company: "Jeevansetu Insurance",
    category: "Insurance",
    employmentType: "Full-time",
    openings: "3",
    description:
      "You will help families choose health and life cover that fits their needs and budget, and support them when they renew or make a claim.",
    qualifications: "Graduate in any discipline, IRDAI licence preferred",
    skills: ["Insurance Sales", "Needs Analysis", "Claims Support"],
    minExperience: "1",
    maxExperience: "3",
    responsibilities: [
      "Understand each family's needs and suggest suitable cover",
      "Explain terms, exclusions and premiums clearly",
      "Help customers with renewals and claims",
    ].join("\n"),
    location: "Kota, Rajasthan",
    workMode: "On-site",
    minCtc: "2,80,000",
    maxCtc: "4,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2026-12-20",
    status: "Archived",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "28 Nov 2026",
    updated: "28 Nov 2026",
    applications: 47,
    applicationsByStatus: [21, 12, 7, 3, 4],
  },
  {
    id: 10,
    title: "Home Loan Sales Officer",
    company: "Gharonda Housing Finance",
    category: "Sales",
    employmentType: "Full-time",
    openings: "4",
    description:
      "You will meet home buyers and builders, explain home loan options and guide each customer from the application to the loan payout.",
    qualifications: "Graduate in any discipline",
    skills: ["Home Loans", "Field Sales", "Documentation"],
    minExperience: "2",
    maxExperience: "5",
    responsibilities: [
      "Build relationships with builders and property agents",
      "Collect and check loan documents",
      "Keep customers informed until the loan is paid out",
    ].join("\n"),
    location: "Indore, Madhya Pradesh",
    workMode: "On-site",
    minCtc: "3,60,000",
    maxCtc: "5,00,000",
    salaryPeriod: "Per year",
    showSalary: true,
    deadline: "2026-12-31",
    status: "Published",
    instructions:
      "Attach your latest resume. Shortlisted candidates get a call within 7 working days.",
    posted: "19 Nov 2026",
    updated: "19 Nov 2026",
    applications: 61,
    applicationsByStatus: [27, 16, 8, 4, 6],
  },
];

/* -------------------------------------------------------------------------- */
/* Options and helpers                                                        */
/* -------------------------------------------------------------------------- */

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Applies changes to a job. Publishing for the first time also sets the posted date. */
const updateJob = (job: Job, changes: Partial<Job>): Job => {
  const today = formatDate(new Date());
  const next = { ...job, ...changes, updated: today };
  return next.status === "Published" && !next.posted ? { ...next, posted: today } : next;
};

/** "Aravali Wealth Partners / Private Clients" -> "Aravali Wealth Partners" */
const getCompanyName = (job: Job) => job.company.split(" / ")[0];

/** "Jaipur, Rajasthan" -> "Jaipur" */
const getCity = (job: Job) => job.location.split(",")[0].trim();

const parseRupees = (value: string) => Number(value.replace(/\D/g, ""));

/** ₹6–8.5 LPA for a yearly salary, ₹25–40K/month for a monthly one */
const formatCtc = (job: Job) => {
  const isMonthly = job.salaryPeriod === "Per month";
  const format = (value: string) =>
    Number((parseRupees(value) / (isMonthly ? 1000 : 100000)).toFixed(2));
  return `₹${format(job.minCtc)}–${format(job.maxCtc)}${isMonthly ? "K/month" : " LPA"}`;
};

const formatExperience = (job: Job) => `${job.minExperience}–${job.maxExperience} yrs`;

const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const minExperienceOptions = ["0", "1", "2", "3", "5", "8", "10"];
const maxExperienceOptions = ["1", "2", "3", "5", "8", "10", "15"];
const salaryPeriods = ["Per year", "Per month"];
const workModes: { value: string; icon: LucideIcon }[] = [
  { value: "On-site", icon: Building2 },
  { value: "Remote", icon: House },
  { value: "Hybrid", icon: Building },
];
const editableStatuses: JobStatus[] = ["Draft", "Published"];

// Same limits as Add New Job
const DESCRIPTION_MIN = 100;
const DESCRIPTION_MAX = 3000;

const formatYears = (years: string) =>
  years === "0" ? "Fresher" : `${years} ${years === "1" ? "year" : "years"}`;

/** Keeps a saved value selectable even if it isn't one of the usual options */
const withSavedYears = (options: string[], saved: string) =>
  options.includes(saved) ? options : [...options, saved].sort((a, b) => Number(a) - Number(b));

/** Indian digit grouping: 600000 -> 6,00,000 */
const formatRupees = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  return digits ? Number(digits).toLocaleString("en-IN") : "";
};

/** YYYY-MM-DD -> 15 Jan 2027 */
const formatDeadline = (value: string) => formatDate(new Date(`${value}T00:00:00`));

/** Today as YYYY-MM-DD in local time, the format date inputs use */
const getToday = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

const getLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const notConnected = (feature: string) => toast.info(`${feature} isn't connected yet.`);

/* -------------------------------------------------------------------------- */
/* Sections and validation                                                    */
/* -------------------------------------------------------------------------- */

const sections = {
  basic: {
    title: "Basic Job Information",
    fields: ["title", "company", "category", "employmentType", "openings", "description"],
  },
  requirements: {
    title: "Job Requirements",
    fields: ["qualifications", "skills", "minExperience", "maxExperience", "responsibilities"],
  },
  location: { title: "Location and Work Details", fields: ["location", "workMode"] },
  salary: {
    title: "Salary Details",
    fields: ["minCtc", "maxCtc", "salaryPeriod", "showSalary"],
  },
  application: {
    title: "Application Details",
    fields: ["deadline", "status", "instructions"],
  },
} satisfies Record<string, { title: string; fields: (keyof Job)[] }>;

type SectionName = keyof typeof sections;
const sectionNames = Object.keys(sections) as SectionName[];
// The first two sit next to the side panels, the rest use the full width below them
const topSections = sectionNames.slice(0, 2);
const wideSections = sectionNames.slice(2);

type FieldName = keyof Job;
type TextFieldName = {
  [K in FieldName]: Job[K] extends string ? K : never;
}[FieldName];
type Errors = Partial<Record<FieldName, string>>;

/** Checks a whole job; each section shows only the errors of its own fields */
function validate(values: Job, saved: Job): Errors {
  const errors: Errors = {};

  const openings = Number(values.openings);
  if (!Number.isInteger(openings) || openings < 1) errors.openings = "Enter at least 1 opening.";
  if (values.description.trim().length < DESCRIPTION_MIN) {
    errors.description = `Enter at least ${DESCRIPTION_MIN} characters.`;
  }
  if (Number(values.maxExperience) <= Number(values.minExperience)) {
    errors.maxExperience = "Maximum experience must be more than the minimum.";
  }
  if (parseRupees(values.minCtc) === 0) errors.minCtc = "Enter an amount above 0.";
  if (parseRupees(values.maxCtc) <= parseRupees(values.minCtc)) {
    errors.maxCtc = "Maximum CTC must be more than the minimum.";
  }
  // A deadline that has already passed may stay as it is
  if (values.deadline < getToday() && values.deadline !== saved.deadline) {
    errors.deadline = "Choose today or a later date.";
  }

  if (values.skills.length === 0) errors.skills = "This field is required.";
  const required: TextFieldName[] = [
    "title",
    "company",
    "description",
    "qualifications",
    "responsibilities",
    "location",
    "minCtc",
    "maxCtc",
    "deadline",
  ];
  for (const name of required) {
    if (!values[name].trim()) errors[name] = "This field is required.";
  }
  return errors;
}

/* -------------------------------------------------------------------------- */
/* Shared pieces                                                              */
/* -------------------------------------------------------------------------- */

const pillButton =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition-colors";
const outlineButton = "border border-ink/20 bg-white text-ink hover:bg-ice";
const primaryButton = "bg-brand text-white hover:bg-brand-deep";
const headerButton = "h-11 gap-2 px-5 text-[14px]";
const smallButton = "h-10 px-5 text-[13px]";

const panelTitle = "font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink";

/* -------------------------------------------------------------------------- */
/* Header                                                                     */
/* -------------------------------------------------------------------------- */

const badgeOutline = "border border-ink/15 bg-white";

const statusStyles: Record<JobStatus, { badge: string; dot: string }> = {
  Published: { badge: "bg-ice", dot: "bg-brand" },
  Draft: { badge: badgeOutline, dot: "border-[1.5px] border-ink/60" },
  Archived: { badge: "bg-sand", dot: "bg-gold" },
  Closed: { badge: badgeOutline, dot: "bg-ink/40" },
};

function StatusBadge({ status }: { status: JobStatus }) {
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

type Action = "publish" | "unpublish" | "archive" | "delete";

function ActionsMenu({ status, onAction }: { status: JobStatus; onAction: (a: Action) => void }) {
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

  const renderItem = (label: string, Icon: LucideIcon, action: Action, iconClass?: string) => (
    <button
      type="button"
      onClick={() => {
        setOpen(false);
        onAction(action);
      }}
      className="flex h-10 w-full items-center gap-2.5 px-4 text-left text-[13px] font-medium text-ink hover:bg-ice"
    >
      <Icon aria-hidden="true" className={cn("h-4 w-4 text-brand-icon", iconClass)} />
      {label}
    </button>
  );

  return (
    // On phones the menu lines up with the row of buttons, so it stays on the screen
    <div ref={containerRef} className="sm:relative">
      <button
        type="button"
        aria-label="More actions"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(pillButton, outlineButton, "h-11 w-11")}
      >
        <EllipsisVertical className="h-[18px] w-[18px]" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-[200px] sm:left-auto sm:right-0 rounded-[16px] border border-ink/10 bg-white py-1.5">
          {status === "Published"
            ? renderItem("Unpublish", EyeOff, "unpublish")
            : renderItem("Publish", Upload, "publish")}
          {status !== "Archived" && renderItem("Archive", Archive, "archive")}
          <div className="my-1 border-t border-ink/10" />
          {renderItem("Delete", Trash2, "delete", "text-ink")}
        </div>
      )}
    </div>
  );
}

function JobHeader({
  job,
  onEditAll,
  onAction,
}: {
  job: Job;
  onEditAll: () => void;
  onAction: (action: Action) => void;
}) {
  const initials = getCompanyName(job)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <section
      aria-label="Job Header"
      className="mt-5 flex flex-wrap items-start justify-between gap-4"
    >
      <div className="flex min-w-0 items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice font-display text-[20px] font-semibold text-brand-deep"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h2 className="min-w-0 break-words font-display text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              {job.title}
            </h2>
            <StatusBadge status={job.status} />
          </div>
          <p className="mt-1 break-words text-[15px] text-ink/65">{job.company}</p>
          <p className="mt-1 text-[13px] text-ink/60">
            {job.posted ? `Posted ${job.posted}` : "Not posted yet"}
          </p>
        </div>
      </div>
      <div className="relative flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => notConnected("View on Website")}
          className={cn(pillButton, headerButton, outlineButton)}
        >
          <ExternalLink aria-hidden="true" className="h-4 w-4" />
          View on Website
        </button>
        <button
          type="button"
          onClick={onEditAll}
          className={cn(pillButton, headerButton, primaryButton)}
        >
          <Pencil aria-hidden="true" className="h-4 w-4" />
          Edit Job
        </button>
        <ActionsMenu status={job.status} onAction={onAction} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Key facts                                                                  */
/* -------------------------------------------------------------------------- */

// Cell borders for one column, then two, then four from 1200px
const factBorders = [
  "border-b sm:border-r",
  "border-b min-[1200px]:border-r",
  "border-b sm:border-r",
  "border-b",
  "border-b sm:border-r min-[1200px]:border-b-0",
  "border-b min-[1200px]:border-b-0 min-[1200px]:border-r",
  "border-b sm:border-b-0 sm:border-r",
  "",
];

function KeyFacts({ job }: { job: Job }) {
  const facts: [label: string, value: string, icon: LucideIcon][] = [
    ["Category", job.category, BriefcaseBusiness],
    ["Location", job.location, MapPin],
    ["Employment Type", job.employmentType, Clock],
    ["Work Mode", job.workMode, Building2],
    ["CTC", formatCtc(job), IndianRupee],
    ["Experience", formatExperience(job), TrendingUp],
    ["Openings", job.openings, Users],
    ["Application Deadline", formatDeadline(job.deadline), CalendarDays],
  ];
  return (
    <section
      aria-label="Job Key Facts"
      className="mt-6 overflow-hidden rounded-[24px] border border-ink/10 bg-white"
    >
      <dl className="grid grid-cols-1 sm:grid-cols-2 min-[1200px]:grid-cols-4">
        {facts.map(([label, value, Icon], i) => (
          <div key={label} className={cn("min-w-0 border-ink/10 p-5", factBorders[i])}>
            <Icon aria-hidden="true" className="h-[18px] w-[18px] text-brand-icon" />
            <dt className="mt-2.5 text-[13px] text-ink/60">{label}</dt>
            <dd className="mt-0.5 break-words text-[15px] font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sections: view                                                             */
/* -------------------------------------------------------------------------- */

function ViewField({
  label,
  wide,
  children,
}: {
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("min-w-0", wide && "col-span-full")}>
      <dt className="text-[13px] text-ink/60">{label}</dt>
      <dd
        className={cn("mt-1 whitespace-pre-line break-words text-[14px]", wide && "leading-[1.7]")}
      >
        {children}
      </dd>
    </div>
  );
}

function SectionDetails({ section, job }: { section: SectionName; job: Job }) {
  switch (section) {
    case "basic":
      return (
        <>
          <ViewField label="Job Title">{job.title}</ViewField>
          <ViewField label="Company / Department">{job.company}</ViewField>
          <ViewField label="Job Category">{job.category}</ViewField>
          <ViewField label="Employment Type">{job.employmentType}</ViewField>
          <ViewField label="Number of Openings">{job.openings}</ViewField>
          <ViewField label="Job Description" wide>
            {job.description}
          </ViewField>
        </>
      );
    case "requirements":
      return (
        <>
          <ViewField label="Required Qualifications" wide>
            {job.qualifications}
          </ViewField>
          <ViewField label="Required Skills" wide>
            <span className="mt-2 flex flex-wrap gap-2 leading-normal">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="max-w-full rounded-full bg-ice px-3.5 py-1.5 text-[13px] font-medium"
                >
                  {skill}
                </span>
              ))}
            </span>
          </ViewField>
          <ViewField label="Minimum Experience">{formatYears(job.minExperience)}</ViewField>
          <ViewField label="Maximum Experience">{formatYears(job.maxExperience)}</ViewField>
          <ViewField label="Job Responsibilities" wide>
            <ul className="mt-2.5 flex flex-col gap-3">
              {getLines(job.responsibilities).map((line, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-[11px] h-0.5 w-3 shrink-0 bg-gold" />
                  <span className="min-w-0">{line}</span>
                </li>
              ))}
            </ul>
          </ViewField>
        </>
      );
    case "location":
      return (
        <>
          <ViewField label="Job Location">{job.location}</ViewField>
          <ViewField label="Work Mode">{job.workMode}</ViewField>
        </>
      );
    case "salary":
      return (
        <>
          <ViewField label="Minimum CTC">₹{job.minCtc}</ViewField>
          <ViewField label="Maximum CTC">₹{job.maxCtc}</ViewField>
          <ViewField label="Salary Period">{job.salaryPeriod}</ViewField>
          <ViewField label="Show salary publicly">{job.showSalary ? "Yes" : "No"}</ViewField>
        </>
      );
    case "application":
      return (
        <>
          <ViewField label="Application Deadline">{formatDeadline(job.deadline)}</ViewField>
          <ViewField label="Job Status">{job.status}</ViewField>
          <ViewField label="Application Instructions" wide>
            {job.instructions || "None"}
          </ViewField>
        </>
      );
  }
}

/* -------------------------------------------------------------------------- */
/* Sections: edit                                                             */
/* -------------------------------------------------------------------------- */

const fieldId = (name: FieldName) => `job-${name}`;
const errorId = (name: FieldName) => `job-${name}-error`;

const labelClass = "mb-2 block text-[14px] font-semibold text-ink";
const controlClass =
  "w-full rounded-[12px] border border-ink/20 bg-white text-[14px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const inputClass = "h-12 px-3.5";
const textareaClass = "block p-3.5 leading-[1.6]";
const focusRing = "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand";

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-gold-dark">
      *
    </span>
  );
}

function Field({
  name,
  label,
  error,
  required = true,
  wide,
  hint,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  required?: boolean;
  wide?: boolean;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2")}>
      <label htmlFor={fieldId(name)} className={labelClass}>
        {label} {required && <RequiredMark />}
      </label>
      {children}
      {hint && <div className="mt-1.5 text-[12px] text-ink/60">{hint}</div>}
      {error && (
        <p
          id={errorId(name)}
          className="mt-1.5 flex items-center gap-1 text-[12px] font-semibold text-gold-dark"
        >
          <CircleAlert aria-hidden="true" className="h-[13px] w-[13px] shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

const addSkill = (skills: string[], draft: string) => {
  const skill = draft.trim();
  const exists = skills.some((item) => item.toLowerCase() === skill.toLowerCase());
  return skill && !exists ? [...skills, skill] : skills;
};

function SectionEditor({
  section,
  job,
  onCancel,
  onUpdate,
}: {
  section: SectionName;
  job: Job;
  onCancel: () => void;
  onUpdate: (changes: Partial<Job>) => void;
}) {
  // Only what was changed here, so an update never overwrites the rest of the job
  const [changes, setChanges] = React.useState<Partial<Job>>({});
  const [skillDraft, setSkillDraft] = React.useState("");
  // Errors appear after the first try to update, then follow the input
  const [showErrors, setShowErrors] = React.useState(false);

  const values: Job = { ...job, ...changes };
  const errors = showErrors ? validate(values, job) : {};

  const setValue = <K extends FieldName>(name: K, value: Job[K]) =>
    setChanges((prev) => ({ ...prev, [name]: value }));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    // Include a skill that was typed but not added yet
    const skills = addSkill(values.skills, skillDraft);
    const next = skills === values.skills ? changes : { ...changes, skills };
    setChanges(next);
    setSkillDraft("");

    const nextErrors = validate({ ...job, ...next }, job);
    const fields: FieldName[] = sections[section].fields;
    const firstInvalid = fields.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setShowErrors(true);
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }
    // Trim text, and drop empty lines and spaces from the responsibilities
    const cleaned = Object.fromEntries(
      Object.entries(next).map(([name, value]) => [
        name,
        name === "responsibilities"
          ? getLines(String(value)).join("\n")
          : typeof value === "string"
            ? value.trim()
            : value,
      ]),
    ) as Partial<Job>;
    onUpdate(cleaned);
  };

  // Props shared by every input, select and textarea
  const control = (name: TextFieldName, className?: string) => ({
    id: fieldId(name),
    name,
    value: values[name],
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? errorId(name) : undefined,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => setValue(name, event.target.value),
    className: cn(controlClass, className, errors[name] && "border-[1.5px] border-gold-dark"),
  });

  const renderSelect = (
    name: TextFieldName,
    options: string[],
    getLabel: (option: string) => string = (option) => option,
  ) => (
    <div className="relative">
      <select {...control(name, "h-12 appearance-none pl-3.5 pr-10")}>
        {options.map((option) => (
          <option key={option} value={option}>
            {getLabel(option)}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
      />
    </div>
  );

  const renderCtc = (name: "minCtc" | "maxCtc", label: string) => (
    <Field
      name={name}
      label={label}
      error={errors[name]}
      hint={values[name] !== job[name] && `Changed from ₹${job[name]}`}
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-ink/60"
        >
          ₹
        </span>
        <input
          {...control(name, cn("h-12 pl-8 pr-3.5", values[name] !== job[name] && "border-brand"))}
          type="text"
          inputMode="numeric"
          onChange={(event) => setValue(name, formatRupees(event.target.value))}
        />
      </div>
    </Field>
  );

  const renderFields = () => {
    switch (section) {
      case "basic":
        return (
          <>
            <Field name="title" label="Job Title" error={errors.title}>
              <input {...control("title", inputClass)} type="text" />
            </Field>
            <Field name="company" label="Company / Department" error={errors.company}>
              <input {...control("company", inputClass)} type="text" />
            </Field>
            <Field name="category" label="Job Category">
              {renderSelect("category", categories)}
            </Field>
            <Field name="employmentType" label="Employment Type">
              {renderSelect("employmentType", employmentTypes)}
            </Field>
            <Field name="openings" label="Number of Openings" error={errors.openings}>
              <input {...control("openings", inputClass)} type="number" min={1} />
            </Field>
            <Field name="description" label="Job Description" error={errors.description} wide>
              <textarea
                {...control("description", textareaClass)}
                rows={4}
                maxLength={DESCRIPTION_MAX}
              />
            </Field>
          </>
        );
      case "requirements":
        return (
          <>
            <Field
              name="qualifications"
              label="Required Qualifications"
              error={errors.qualifications}
              wide
            >
              <input {...control("qualifications", inputClass)} type="text" />
            </Field>
            <Field name="skills" label="Required Skills" error={errors.skills} wide>
              {values.skills.length > 0 && (
                <div className="mb-2.5 flex flex-wrap gap-2">
                  {values.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-[13px] font-medium"
                    >
                      <span className="truncate">{skill}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${skill}`}
                        onClick={() =>
                          setValue(
                            "skills",
                            values.skills.filter((item) => item !== skill),
                          )
                        }
                        className="shrink-0 rounded-full text-ink/60 hover:text-ink"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <input
                  id={fieldId("skills")}
                  type="text"
                  value={skillDraft}
                  placeholder="Type a skill and press Add"
                  aria-invalid={Boolean(errors.skills)}
                  aria-describedby={errors.skills ? errorId("skills") : undefined}
                  onChange={(event) => setSkillDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                    event.preventDefault(); // Enter adds the skill instead of updating the job
                    setValue("skills", addSkill(values.skills, skillDraft));
                    setSkillDraft("");
                  }}
                  className={cn(
                    controlClass,
                    inputClass,
                    "min-w-0 flex-1",
                    errors.skills && "border-[1.5px] border-gold-dark",
                  )}
                />
                <button
                  type="button"
                  onClick={() => {
                    setValue("skills", addSkill(values.skills, skillDraft));
                    setSkillDraft("");
                  }}
                  className="h-12 shrink-0 rounded-[12px] border border-ink/20 bg-white px-4 text-[13px] font-semibold hover:bg-white/80"
                >
                  Add
                </button>
              </div>
            </Field>
            <Field name="minExperience" label="Minimum Experience">
              {renderSelect(
                "minExperience",
                withSavedYears(minExperienceOptions, job.minExperience),
                formatYears,
              )}
            </Field>
            <Field name="maxExperience" label="Maximum Experience" error={errors.maxExperience}>
              {renderSelect(
                "maxExperience",
                withSavedYears(maxExperienceOptions, job.maxExperience),
                formatYears,
              )}
            </Field>
            <Field
              name="responsibilities"
              label="Job Responsibilities"
              error={errors.responsibilities}
              hint="One on each line"
              wide
            >
              <textarea {...control("responsibilities", textareaClass)} rows={5} />
            </Field>
          </>
        );
      case "location":
        return (
          <>
            <Field name="location" label="Job Location" error={errors.location} wide>
              <input {...control("location", inputClass)} type="text" />
            </Field>
            <fieldset className="min-w-0 sm:col-span-2">
              <legend className={labelClass}>
                Work Mode <RequiredMark />
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {workModes.map(({ value, icon: Icon }) => {
                  const isSelected = values.workMode === value;
                  return (
                    <label
                      key={value}
                      className={cn(
                        "relative flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[12px] border bg-white px-4 text-[14px]",
                        focusRing,
                        isSelected
                          ? "border-[1.5px] border-brand font-semibold text-brand-deep"
                          : "border-ink/20 font-medium",
                      )}
                    >
                      <input
                        type="radio"
                        name="workMode"
                        value={value}
                        checked={isSelected}
                        onChange={() => setValue("workMode", value)}
                        className="sr-only"
                      />
                      <Icon aria-hidden="true" className="h-[17px] w-[17px] text-brand-icon" />
                      {value}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </>
        );
      case "salary":
        return (
          <>
            {renderCtc("minCtc", "Minimum CTC")}
            {renderCtc("maxCtc", "Maximum CTC")}
            <Field name="salaryPeriod" label="Salary Period">
              {renderSelect("salaryPeriod", salaryPeriods)}
            </Field>
            <div>
              <p id="show-salary-label" className={labelClass}>
                Show salary publicly
              </p>
              <div className="flex h-12 items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={values.showSalary}
                  aria-labelledby="show-salary-label"
                  onClick={() => setValue("showSalary", !values.showSalary)}
                  className={cn(
                    "inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                    values.showSalary ? "bg-brand" : "bg-ink/25",
                  )}
                >
                  <span
                    className={cn(
                      "h-5 w-5 rounded-full bg-white transition-transform",
                      values.showSalary ? "translate-x-6" : "translate-x-1",
                    )}
                  />
                </button>
                <span aria-hidden="true" className="text-[14px] font-medium">
                  {values.showSalary ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </>
        );
      case "application":
        return (
          <>
            <Field name="deadline" label="Application Deadline" error={errors.deadline}>
              <input {...control("deadline", inputClass)} type="date" min={getToday()} />
            </Field>
            <fieldset className="min-w-0">
              <legend className={labelClass}>
                Job Status <RequiredMark />
              </legend>
              <div className="grid h-12 grid-cols-2 rounded-[12px] border border-ink/20 bg-white p-1">
                {editableStatuses.map((status) => (
                  <label
                    key={status}
                    className={cn(
                      "relative flex cursor-pointer items-center justify-center rounded-[8px] text-[13px] font-semibold transition-colors",
                      focusRing,
                      values.status === status ? "bg-brand text-white" : "text-ink/70",
                    )}
                  >
                    <input
                      type="radio"
                      name="status"
                      value={status}
                      checked={values.status === status}
                      onChange={() => setValue("status", status)}
                      className="sr-only"
                    />
                    {status}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field
              name="instructions"
              label="Application Instructions"
              required={false}
              hint="Optional"
              wide
            >
              <textarea {...control("instructions", textareaClass)} rows={3} />
            </Field>
          </>
        );
    }
  };

  return (
    <form noValidate onSubmit={submit} className="rounded-[24px] bg-ice p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className={panelTitle}>{sections[section].title}</h3>
        <span className="inline-flex h-8 shrink-0 items-center gap-2 rounded-full bg-white px-3.5 text-[12px] font-semibold">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
          Editing
        </span>
      </div>
      <div
        className={cn(
          "mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2",
          section === "salary" && "items-start lg:grid-cols-4",
        )}
      >
        {renderFields()}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
        <p className="text-[13px] text-ink/65">
          {values.status === "Published"
            ? "Changes show on the website as soon as you update."
            : "This job is not on the website, so only admins see the changes."}
        </p>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className={cn(pillButton, smallButton, outlineButton, "hover:bg-white/80")}
          >
            Cancel
          </button>
          <button type="submit" className={cn(pillButton, smallButton, primaryButton)}>
            Update Job
          </button>
        </div>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Side panels                                                                */
/* -------------------------------------------------------------------------- */

// Same order as applicationStatuses
const applicationColors = [
  barColors.brand,
  barColors.brandDeep,
  barColors.gold,
  barColors.ink,
  barColors.muted,
];

function ApplicationsPanel({ job }: { job: Job }) {
  return (
    <section aria-label="Applications" className="rounded-[24px] bg-ice p-6">
      <h3 className={panelTitle}>Applications</h3>
      <p className="mt-3 flex items-baseline gap-2.5">
        <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.02em]">
          {job.applications}
        </span>
        <span className="text-[13px] text-ink/60">received so far</span>
      </p>
      <SegmentBar
        segments={applicationStatuses.map((name, i) => ({
          name,
          value: job.applicationsByStatus[i],
          color: applicationColors[i],
        }))}
        surface="#EEF3FF"
        className="mt-5 bg-white"
      />
      <dl className="mt-5 flex flex-col gap-3 text-[13px]">
        {applicationStatuses.map((status, i) => (
          <div key={status} className="flex items-center justify-between">
            <dt className="flex items-center gap-2.5 text-ink/80">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: applicationColors[i] }}
              />
              {status}
            </dt>
            <dd className="font-semibold">{job.applicationsByStatus[i]}</dd>
          </div>
        ))}
      </dl>
      <Link
        to={adminPaths.applications}
        className={cn(
          pillButton,
          "mt-6 h-11 w-full border border-ink/10 bg-white text-[14px] hover:bg-white/80",
        )}
      >
        Review Applications
      </Link>
    </section>
  );
}

function ListingSettings({ job }: { job: Job }) {
  const rows = [
    ["Status", job.status],
    ["Salary shown publicly", job.showSalary ? "Yes" : "No"],
    ["Salary period", job.salaryPeriod],
    ["Posted by", "Neha Sharma"],
    ["Last updated", job.updated],
  ];
  return (
    <section
      aria-label="Listing Settings"
      className="rounded-[24px] border border-ink/10 bg-white p-6"
    >
      <h3 className={panelTitle}>Listing Settings</h3>
      <dl className="mt-4 divide-y divide-ink/10 text-[13px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3 last:pb-0">
            <dt className="text-ink/60">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Confirmation dialog                                                        */
/* -------------------------------------------------------------------------- */

const actionContent: Record<
  Action,
  { title: string; button: string; icon: LucideIcon; describe: (job: Job) => string }
> = {
  publish: {
    title: "Publish this job?",
    button: "Publish Job",
    icon: Upload,
    describe: (job) =>
      `${job.title}, ${getCity(job)} will be visible to candidates on the website straight away.`,
  },
  unpublish: {
    title: "Unpublish this job?",
    button: "Unpublish Job",
    icon: EyeOff,
    describe: (job) =>
      `${job.title}, ${getCity(job)} will be hidden from candidates and saved as a draft. Its ${job.applications} applications are kept.`,
  },
  archive: {
    title: "Archive this job?",
    button: "Archive Job",
    icon: Archive,
    describe: (job) =>
      `${job.title}, ${getCity(job)} will be removed from the website. Its ${job.applications} applications are kept and you can publish it again.`,
  },
  delete: {
    title: "Delete this job?",
    button: "Delete Job",
    icon: Trash2,
    describe: (job) =>
      `${job.title}, ${getCity(job)} and its ${job.applications} applications will be permanently removed. This cannot be undone.`,
  },
};

function ConfirmDialog({
  open,
  action,
  job,
  onClose,
  onConfirm,
}: {
  open: boolean;
  action: Action;
  job: Job;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const { title, button, icon: Icon, describe } = actionContent[action];
  const isDelete = action === "delete";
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
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </div>
        <DialogTitle className="mt-4 text-[22px] leading-tight tracking-[-0.02em]">
          {title}
        </DialogTitle>
        <DialogDescription className="mt-2 text-[14px] leading-relaxed text-ink/70">
          {describe(job)}
        </DialogDescription>
        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          <DialogClose className={cn(pillButton, smallButton, outlineButton)}>Cancel</DialogClose>
          <button
            type="button"
            onClick={onConfirm}
            className={cn(
              pillButton,
              smallButton,
              isDelete ? "bg-ink text-white hover:bg-ink/90" : primaryButton,
            )}
          >
            {button}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

const sectionId = (section: SectionName) => `job-section-${section}`;

function JobDetails({
  job,
  startInEdit,
  setJobs,
}: {
  job: Job;
  startInEdit: boolean;
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
}) {
  const navigate = useNavigate();
  const [editing, setEditing] = React.useState<SectionName[]>(startInEdit ? sectionNames : []);
  const [action, setAction] = React.useState<Action>("unpublish");
  const [dialogOpen, setDialogOpen] = React.useState(false);

  // TODO: call the admin API here. For now changes last until the page is reloaded
  const save = (changes: Partial<Job>) =>
    setJobs((prev) => prev.map((item) => (item.id === job.id ? updateJob(item, changes) : item)));

  // After switching between view and edit, move the focus to the first field or the Edit button
  const focusSection = (section: SectionName) =>
    requestAnimationFrame(() =>
      document
        .getElementById(sectionId(section))
        ?.querySelector<HTMLElement>("input, button")
        ?.focus({ preventScroll: true }),
    );

  const startEditing = (section: SectionName) => {
    setEditing((prev) => [...prev, section]);
    focusSection(section);
  };

  const stopEditing = (section: SectionName) => {
    setEditing((prev) => prev.filter((item) => item !== section));
    focusSection(section);
  };

  const editAll = () => {
    setEditing(sectionNames);
    focusSection("basic");
    document
      .getElementById(sectionId("basic"))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const update = (section: SectionName, changes: Partial<Job>) => {
    stopEditing(section);
    const isChanged = (Object.keys(changes) as FieldName[]).some(
      (name) => String(changes[name]) !== String(job[name]),
    );
    if (!isChanged) {
      toast.info("Nothing was changed.");
      return;
    }
    save(changes);
    const isLive = (changes.status ?? job.status) === "Published";
    toast.success(isLive ? "Job updated. Your changes are live." : "Job updated.");
  };

  const confirm = () => {
    setDialogOpen(false);
    if (action === "delete") {
      navigate(adminPaths.jobs, { replace: true });
      setJobs((prev) => prev.filter((item) => item.id !== job.id));
      toast.success(`${job.title} deleted.`);
      return;
    }
    const status = { publish: "Published", unpublish: "Draft", archive: "Archived" } as const;
    save({ status: status[action] });
    const verb = { publish: "published", unpublish: "unpublished", archive: "archived" };
    toast.success(`${job.title} ${verb[action]}.`);
  };

  const renderSection = (section: SectionName) => {
    const isWide = wideSections.includes(section);
    return (
      <section
        key={section}
        id={sectionId(section)}
        aria-label={sections[section].title}
        className={cn("py-7 last:pb-0", !isWide && "first:pt-0")}
      >
        {editing.includes(section) ? (
          <SectionEditor
            section={section}
            job={job}
            onCancel={() => stopEditing(section)}
            onUpdate={(changes) => update(section, changes)}
          />
        ) : (
          <>
            <div className="flex items-center justify-between gap-4">
              <h3 className={panelTitle}>{sections[section].title}</h3>
              <button
                type="button"
                aria-label={`Edit ${sections[section].title}`}
                onClick={() => startEditing(section)}
                className={cn(
                  pillButton,
                  outlineButton,
                  "h-9 shrink-0 gap-1.5 px-4 text-[13px]",
                )}
              >
                <Pencil aria-hidden="true" className="h-3.5 w-3.5 text-brand-icon" />
                Edit
              </button>
            </div>
            <dl
              className={cn(
                "mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2",
                isWide && "lg:grid-cols-4",
              )}
            >
              <SectionDetails section={section} job={job} />
            </dl>
          </>
        )}
      </section>
    );
  };

  return (
    <div>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px]">
        <Link
          to={adminPaths.jobs}
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Manage Jobs
        </Link>
        <span aria-hidden="true" className="text-ink/40">
          /
        </span>
        <span aria-current="page" className="truncate text-ink/60">
          {job.title}
        </span>
      </nav>

      <JobHeader
        job={job}
        onEditAll={editAll}
        onAction={(next) => {
          setAction(next);
          setDialogOpen(true);
        }}
      />
      <KeyFacts job={job} />

      <div className="mt-8 flex flex-col gap-10 min-[1200px]:flex-row min-[1200px]:items-start">
        <div className="min-w-0 flex-1 divide-y divide-ink/10">
          {topSections.map(renderSection)}
        </div>

        <div className="flex w-full shrink-0 flex-col gap-5 min-[1200px]:w-[35%]">
          <ApplicationsPanel job={job} />
          <ListingSettings job={job} />
        </div>
      </div>

      <div className="mt-7 divide-y divide-ink/10 border-t border-ink/10">
        {wideSections.map(renderSection)}
      </div>

      <ConfirmDialog
        open={dialogOpen}
        action={action}
        job={job}
        onClose={() => setDialogOpen(false)}
        onConfirm={confirm}
      />
    </div>
  );
}

/** View, edit and update one job. "?edit=true" opens it with every section ready to edit. */
export function ManageJob() {
  const { jobId } = useParams();
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = React.useState(sampleJobs);
  const job = jobs.find(({ id }) => String(id) === jobId);

  if (!job) {
    return (
      <section className="py-12 text-center">
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em]">Job not found</h2>
        <p className="mt-2 text-[15px] text-ink/65">It may have been deleted.</p>
        <Link
          to={adminPaths.jobs}
          className={cn(pillButton, headerButton, primaryButton, "mt-6")}
        >
          Back to Manage Jobs
        </Link>
      </section>
    );
  }
  return (
    <JobDetails
      key={job.id}
      job={job}
      startInEdit={searchParams.get("edit") === "true"}
      setJobs={setJobs}
    />
  );
}
