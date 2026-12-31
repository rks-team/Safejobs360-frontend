import * as React from "react";
import { Link } from "react-router-dom";
import {
  Archive,
  BriefcaseBusiness,
  ChevronDown,
  CircleCheck,
  EllipsisVertical,
  Eye,
  EyeOff,
  FilePen,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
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
import { barColors, SegmentBar, type Segment } from "@/pages/admin/SegmentBar";
import { adminPaths, getJobPath } from "@/routes/adminPaths";
import {api} from "@/lib/api";
import {JOBS} from "@/lib/url";

/* -------------------------------------------------------------------------- */
/* Sample data. TODO: replace with the admin API                              */
/* -------------------------------------------------------------------------- */

type JobStatus = "Published" | "Draft" | "Archived" | "Closed";

type Job = {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  type: string;
  ctc: string;
  experience: string;
  applications: number;
  posted: string | null;
  status: JobStatus;
};

type BackendJob = {
  _id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  jobType: string;
  minExperience: number;
  maxExperience: number;
  minCtc?: number;
  maxCtc?: number;
  status: JobStatus;
  createdAt: string;
};

function toPageJob(job : BackendJob): Job{
  return{
     id: job._id,
    title: job.title,
    company: job.company,
    category: job.category,
    location: job.location,
    type: job.jobType,
    ctc: job.minCtc && job.maxCtc ? `₹${job.minCtc}–${job.maxCtc} LPA` : "Not given",
    experience: job.maxExperience === 0 ? "Fresher" : `${job.minExperience}–${job.maxExperience} yrs`,
    applications: 0,
    posted: job.status === "Draft" ? null : new Date(job.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
    status: job.status,
  };

}

// Newest first
// const sampleJobs: Job[] = [
//   {
//     id: 1,
//     title: "Relationship Manager",
//     company: "Aravali Wealth Partners",
//     category: "Wealth Management",
//     location: "Jaipur",
//     type: "Full-time",
//     ctc: "₹6–8.5 LPA",
//     experience: "3–5 yrs",
//     applications: 64,
//     posted: "21 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 2,
//     title: "Credit Underwriter",
//     company: "Marudhara Capital Finance",
//     category: "Credit & Risk",
//     location: "Jodhpur",
//     type: "Full-time",
//     ctc: "₹5–7 LPA",
//     experience: "2–4 yrs",
//     applications: 38,
//     posted: "20 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 3,
//     title: "Branch Operations Manager",
//     company: "Navkiran Small Finance Bank",
//     category: "Operations",
//     location: "Lucknow",
//     type: "Full-time",
//     ctc: "₹7–9 LPA",
//     experience: "5–8 yrs",
//     applications: 0,
//     posted: null,
//     status: "Draft",
//   },
//   {
//     id: 4,
//     title: "Equity Dealer, NISM Certified",
//     company: "Dhanvriksh Broking",
//     category: "Trading",
//     location: "Ahmedabad",
//     type: "Full-time",
//     ctc: "₹3.6–5 LPA",
//     experience: "1–3 yrs",
//     applications: 92,
//     posted: "17 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 5,
//     title: "Financial Analyst",
//     company: "Suvidha Asset Services",
//     category: "Finance",
//     location: "Mumbai",
//     type: "Full-time",
//     ctc: "₹6.5–9 LPA",
//     experience: "2–5 yrs",
//     applications: 128,
//     posted: "11 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 6,
//     title: "Business Development Executive",
//     company: "Pinkcity Securities",
//     category: "Sales",
//     location: "Delhi",
//     type: "Full-time",
//     ctc: "₹3.5–5 LPA",
//     experience: "1–3 yrs",
//     applications: 76,
//     posted: "10 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 7,
//     title: "Equity Research Analyst",
//     company: "Dhanvriksh Broking",
//     category: "Research",
//     location: "Pune",
//     type: "Full-time",
//     ctc: "₹8–12 LPA",
//     experience: "3–6 yrs",
//     applications: 54,
//     posted: "8 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 8,
//     title: "Customer Support Executive",
//     company: "Sahyadri Payments",
//     category: "Customer Support",
//     location: "Bengaluru",
//     type: "Contract",
//     ctc: "₹2.8–3.6 LPA",
//     experience: "0–2 yrs",
//     applications: 143,
//     posted: "4 Dec 2026",
//     status: "Published",
//   },
//   {
//     id: 9,
//     title: "Insurance Advisor, Health & Life",
//     company: "Jeevansetu Insurance",
//     category: "Insurance",
//     location: "Kota",
//     type: "Full-time",
//     ctc: "₹2.8–4 LPA",
//     experience: "1–3 yrs",
//     applications: 47,
//     posted: "28 Nov 2026",
//     status: "Archived",
//   },
//   {
//     id: 10,
//     title: "Home Loan Sales Officer",
//     company: "Gharonda Housing Finance",
//     category: "Sales",
//     location: "Indore",
//     type: "Full-time",
//     ctc: "₹3.6–5 LPA",
//     experience: "2–5 yrs",
//     applications: 61,
//     posted: "19 Nov 2026",
//     status: "Published",
//   },
// ];

// Jobs that exist in the design's totals (186) but have no sample row above
// const jobsWithoutSample: Record<JobStatus, number> = {
//   Published: 134,
//   Draft: 17,
//   Archived: 25,
//   Closed: 0,
// };

// const categories = [
//   "Wealth Management",
//   "Credit & Risk",
//   "Operations",
//   "Trading",
//   "Finance",
//   "Sales",
//   "Research",
//   "Customer Support",
//   "Insurance",
// ];

// const locations = [
//   "Jaipur",
//   "Jodhpur",
//   "Lucknow",
//   "Ahmedabad",
//   "Mumbai",
//   "Delhi",
//   "Pune",
//   "Bengaluru",
//   "Kota",
//   "Indore",
// ];

const statuses: JobStatus[] = ["Published", "Draft", "Archived", "Closed"];
type StatusFilter = "All" | JobStatus;
const statusFilters: StatusFilter[] = ["All", ...statuses];

type SortBy = "newest" | "oldest" | "applications";

const formatToday = () =>
  new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* -------------------------------------------------------------------------- */
/* Summary                                                                    */
/* -------------------------------------------------------------------------- */

// Cell borders for one column, then 2 x 2, then a single row from 1200px
const summaryCellBorders = [
  "border-b sm:border-r min-[1200px]:border-b-0",
  "border-b min-[1200px]:border-b-0 min-[1200px]:border-r",
  "border-b sm:border-b-0 sm:border-r",
  "",
];

const statusColors: Record<JobStatus, string> = {
  Published: barColors.brand,
  Draft: barColors.muted,
  Archived: barColors.gold,
  Closed: barColors.ink,
};

function Summary({ counts }: { counts: Record<StatusFilter, number> }) {
  const getSegment = (status: JobStatus): Segment => ({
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
  }[] = [
    {
      label: "Total Jobs",
      value: counts.All,
      note: "All job postings",
      icon: BriefcaseBusiness,
      segments: statuses.map(getSegment),
    },
    {
      label: "Active Jobs",
      value: counts.Published,
      note: "Published and open",
      icon: CircleCheck,
      segments: [getSegment("Published")],
    },
    {
      label: "Draft Jobs",
      value: counts.Draft,
      note: "Not published yet",
      icon: FilePen,
      segments: [getSegment("Draft")],
    },
    {
      label: "Archived Jobs",
      value: counts.Archived,
      note: "No longer listed",
      icon: Archive,
      segments: [getSegment("Archived")],
    },
  ];

  return (
    <section
      aria-label="Job Summary"
      className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-ink/10 bg-white sm:grid-cols-2 min-[1200px]:grid-cols-4"
    >
      {cells.map(({ label, value, note, icon: Icon, segments }, i) => (
        <div key={label} className={cn("border-ink/10 p-[22px]", summaryCellBorders[i])}>
          <div className="flex items-center gap-2 text-[13px] font-medium text-ink/75">
            <Icon aria-hidden="true" className="h-4 w-4 text-brand-icon" />
            {label}
          </div>
          <p className="mt-2.5 font-display text-[34px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {value}
          </p>
          <p className="mt-2.5 text-[12px] text-ink/60">{note}</p>
          <SegmentBar segments={segments} total={counts.All} className="mt-3" />
        </div>
      ))}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Controls                                                                   */
/* -------------------------------------------------------------------------- */

function Select({
  wrapperClassName,
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { wrapperClassName?: string }) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select
        className={cn(
          "w-full appearance-none border border-ink/20 bg-white pr-8 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand",
          className,
        )}
        {...props}
      />
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
      />
    </div>
  );
}

const filterSelect = "h-[44px] rounded-[12px] pl-3 font-medium";

/* -------------------------------------------------------------------------- */
/* Job rows: stacked cards on small screens, table-like grid from 1200px      */
/* -------------------------------------------------------------------------- */

const columns =
  "min-[1200px]:grid min-[1200px]:grid-cols-[minmax(0,1fr)_98px_76px_70px_82px_62px_70px_80px_90px_90px] min-[1200px]:gap-x-2";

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
      <span className="font-semibold text-ink/60 min-[1200px]:hidden">{label}: </span>
      {children}
    </span>
  );
}

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-ice min-[1200px]:h-7 min-[1200px]:w-7";
const iconButtonIcon = "h-4 w-4 min-[1200px]:h-3.5 min-[1200px]:w-3.5";

type JobActions = {
  onSetStatus: (job: Job, status: JobStatus) => void;
  onArchive: (job: Job) => void;
  onDelete: (job: Job) => void;
};

function RowMenu({ job, onSetStatus, onArchive, onDelete }: { job: Job } & JobActions) {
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

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };

  const item =
    "flex h-10 w-full items-center gap-2.5 px-4 text-left text-[13px] font-medium text-ink hover:bg-ice";
  const itemIcon = "h-4 w-4 text-brand-icon";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        title="More actions"
        aria-label={`More actions for ${job.title}`}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={iconButton}
      >
        <EllipsisVertical className={iconButtonIcon} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-44 rounded-[16px] border border-ink/15 bg-white py-1.5 min-[1200px]:left-auto min-[1200px]:right-0">
          {job.status === "Published" ? (
            <button
              type="button"
              className={item}
              onClick={() => run(() => onSetStatus(job, "Draft"))}
            >
              <EyeOff aria-hidden="true" className={itemIcon} />
              Unpublish
            </button>
          ) : (
            <button
              type="button"
              className={item}
              onClick={() => run(() => onSetStatus(job, "Published"))}
            >
              <Upload aria-hidden="true" className={itemIcon} />
              Publish
            </button>
          )}
          {job.status !== "Archived" && (
            <button type="button" className={item} onClick={() => run(() => onArchive(job))}>
              <Archive aria-hidden="true" className={itemIcon} />
              Archive
            </button>
          )}
          <div className="my-1 border-t border-ink/10" />
          <button type="button" className={item} onClick={() => run(() => onDelete(job))}>
            <Trash2 aria-hidden="true" className="h-4 w-4" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

function JobRow({ job, ...actions }: { job: Job } & JobActions) {
  return (
    <div
      className={cn(
        "py-4 min-[1200px]:min-h-[64px] min-[1200px]:items-center min-[1200px]:px-3 min-[1200px]:py-2.5",
        columns,
      )}
    >
      <div className="flex items-start justify-between gap-3 min-[1200px]:contents">
        <div className="min-w-0">
          <p className="font-semibold text-ink">{job.title}</p>
          <p className="text-[12px] text-ink/60">{job.company}</p>
        </div>
        <div className="shrink-0 min-[1200px]:order-9">
          <StatusBadge status={job.status} />
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-ink/80 sm:grid-cols-3 min-[1200px]:contents">
        <Detail label="Category" className="min-[1200px]:order-2">
          {job.category}
        </Detail>
        <Detail label="Location" className="break-words min-[1200px]:order-3">
          {job.location}
        </Detail>
        <Detail label="Type" className="whitespace-nowrap min-[1200px]:order-4">
          {job.type}
        </Detail>
        <Detail label="CTC" className="whitespace-nowrap min-[1200px]:order-5">
          {job.ctc}
        </Detail>
        <Detail label="Experience" className="whitespace-nowrap min-[1200px]:order-6">
          {job.experience}
        </Detail>
        <Detail label="Applications" className="min-[1200px]:order-7">
          {job.applications}
        </Detail>
        <Detail label="Posted" className="whitespace-nowrap text-xs min-[1200px]:order-8">
          {job.posted ?? "Not posted"}
        </Detail>
      </div>
      <div className="mt-3 flex items-center gap-[3px] min-[1200px]:order-10 min-[1200px]:mt-0">
        <Link
          to={getJobPath(job.id)}
          title="View Job"
          aria-label={`View ${job.title}`}
          className={iconButton}
        >
          <Eye className={iconButtonIcon} />
        </Link>
        <Link
          to={`${getJobPath(job.id)}?edit=true`}
          title="Edit Job"
          aria-label={`Edit ${job.title}`}
          className={iconButton}
        >
          <Pencil className={iconButtonIcon} />
        </Link>
        <RowMenu job={job} {...actions} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Confirmation dialog                                                        */
/* -------------------------------------------------------------------------- */

type Confirmation = { action: "archive" | "delete"; job: Job };

function ConfirmDialog({
  open,
  confirmation,
  onClose,
  onConfirm,
}: {
  open: boolean;
  confirmation: Confirmation | null;
  onClose: () => void;
  onConfirm: (confirmation: Confirmation) => void;
}) {
  if (!confirmation) return null;
  const { action, job } = confirmation;
  const isArchive = action === "archive";
  const Icon = isArchive ? Archive : Trash2;
  const button =
    "inline-flex h-10 items-center justify-center rounded-full px-5 text-[13px] font-semibold transition-colors";

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-[440px] gap-0 rounded-[24px] bg-white text-ink sm:p-6">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full",
            isArchive ? "bg-ice text-brand-icon" : "bg-sand text-ink",
          )}
        >
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
        </div>
        <DialogTitle className="mt-4 text-[22px] leading-tight tracking-[-0.02em]">
          {isArchive ? "Archive this job?" : "Delete this job?"}
        </DialogTitle>
        <DialogDescription className="mt-2 text-[14px] leading-relaxed text-ink/70">
          {isArchive
            ? `${job.title}, ${job.location} will be removed from the website. Its ${job.applications} applications are kept and you can publish it again.`
            : `${job.title}, ${job.location} and its ${job.applications} applications will be permanently removed. This cannot be undone.`}
        </DialogDescription>
        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          <DialogClose className={cn(button, "border border-ink/20 bg-white text-ink hover:bg-ice")}>
            Cancel
          </DialogClose>
          <button
            type="button"
            onClick={() => onConfirm(confirmation)}
            className={cn(
              button,
              "text-white",
              isArchive ? "bg-brand hover:bg-brand-deep" : "bg-ink hover:bg-ink/90",
            )}
          >
            {isArchive ? "Archive Job" : "Delete Job"}
          </button>
        </div>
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
  const stepButton =
    "h-9 rounded-full border border-ink/15 bg-white px-3.5 text-[13px] font-semibold text-ink enabled:hover:bg-ice disabled:cursor-not-allowed disabled:text-ink/40";

  return (
    <section
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-4 text-[13px] text-ink/75"
    >
      <p aria-live="polite">
        {shown > 0
          ? `Showing ${first}–${first + shown - 1} of ${total} jobs`
          : `Showing 0 of ${total} jobs`}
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
            className="h-9 rounded-[10px] pl-2.5 font-semibold"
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
                  "flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold",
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

// The sidebar, top bar and footer line come from AdminLayout
export function ManageJobs() {
  const [jobs, setJobs] = React.useState<Job[]>([]);
  const [status, setStatus] = React.useState<StatusFilter>("All");
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortBy>("newest");
  const [pageSize, setPageSize] = React.useState(10);
  const [requestedPage, setPage] = React.useState(1);
  // Kept while the dialog animates out, so its text doesn't disappear early
  const [confirmation, setConfirmation] = React.useState<Confirmation | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  React.useEffect(()=>{
    async function loadJobs (){
      try{
        const response = await api.get(JOBS.admin);
        setJobs(response.data.jobs.map(toPageJob));
      }catch{
        toast.error("Could not load thejobs")
      }
    }
    loadJobs()
  },[]);

  const categories = [...new Set(jobs.map((job)=> job.category).filter(Boolean))].sort();
  const locations = [...new Set(jobs.map((job)=> job.location).filter(Boolean))].sort();

  const counts = { All: 0 } as Record<StatusFilter, number>;
  for (const s of statuses) {
    counts[s] =  jobs.filter((job) => job.status === s).length;
    counts.All += counts[s];
  }

  const query = search.trim().toLowerCase();
  const matches = jobs.filter(
    (job) =>
      (status === "All" || job.status === status) &&
      (!category || job.category === category) &&
      (!location || job.location === location) &&
      (!query || `${job.title} ${job.company}`.toLowerCase().includes(query)),
  );
  if (sortBy === "oldest") matches.reverse();
  if (sortBy === "applications") matches.sort((a, b) => b.applications - a.applications);

  // Search, category and location can only look through the sample rows
  const isNarrowed = Boolean(query || category || location);
  const total = isNarrowed ? matches.length : counts[status];
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const visibleJobs = matches.slice((page - 1) * pageSize, page * pageSize);

  // Every filter change goes back to the first page
  const withPageReset =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setPage(1);
    };
  const changeStatus = withPageReset(setStatus);
  const changeSearch = withPageReset(setSearch);
  const changeCategory = withPageReset(setCategory);
  const changeLocation = withPageReset(setLocation);
  const changeSort = withPageReset(setSortBy);
  const changePageSize = withPageReset(setPageSize);

  // TODO: call the admin API here. For now changes last until the page is reloaded
  const updateStatus = (job: Job, next: JobStatus) => {
    setJobs((prev) =>
      prev.map((item) =>
        item.id === job.id
          ? {
              ...item,
              status: next,
              posted: next === "Published" ? (item.posted ?? formatToday()) : item.posted,
            }
          : item,
      ),
    );
    const verb = { Published: "published", Draft: "unpublished", Archived: "archived", Closed: "closed" };
    toast.success(`${job.title} ${verb[next]}.`);
  };

  const askToConfirm = (action: Confirmation["action"]) => (job: Job) => {
    setConfirmation({ action, job });
    setDialogOpen(true);
  };

  const confirm = ({ action, job }: Confirmation) => {
    setDialogOpen(false);
    if (action === "archive") {
      updateStatus(job, "Archived");
    } else {
      setJobs((prev) => prev.filter((item) => item.id !== job.id));
      toast.success(`${job.title} deleted.`);
    }
  };

  return (
    <>
      <section
        aria-label="Page Header"
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <h2 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            Manage Jobs
          </h2>
          <p className="mt-1 text-[15px] text-ink/65">
            Create, monitor and manage all job postings on SAFEJOBS360.
          </p>
        </div>
        <Link
          to={adminPaths.addJob}
          className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          <Plus aria-hidden="true" className="h-[18px] w-[18px]" />
          Add New Job
        </Link>
      </section>

      <Summary counts={counts} />

      <section aria-label="Filters and Search" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-ink/10">
          {statusFilters.map((filter) => {
            const isActive = filter === status;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => changeStatus(filter)}
                className={cn(
                  "-mb-px whitespace-nowrap border-b-2 pb-3 text-[14px] font-semibold",
                  isActive
                    ? "border-brand text-ink"
                    : "border-transparent text-ink/60 hover:text-ink",
                )}
              >
                {filter} <span className="ml-1 text-ink/60">{counts[filter]}</span>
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
              aria-label="Search by job title or company"
              placeholder="Search by job title or company"
              value={search}
              onChange={(event) => changeSearch(event.target.value)}
              className="h-[44px] w-full rounded-[12px] border border-ink/20 bg-white pl-10 pr-4 text-[13px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 min-[1200px]:flex min-[1200px]:shrink-0">
            <Select
              aria-label="Filter by category"
              value={category}
              onChange={(event) => changeCategory(event.target.value)}
              wrapperClassName="min-[1200px]:w-[160px]"
              className={filterSelect}
            >
              <option value="">All categories</option>
              {categories.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </Select>
            <Select
              aria-label="Filter by location"
              value={location}
              onChange={(event) => changeLocation(event.target.value)}
              wrapperClassName="min-[1200px]:w-[150px]"
              className={filterSelect}
            >
              <option value="">All locations</option>
              {locations.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </Select>
            <Select
              aria-label="Sort jobs"
              value={sortBy}
              onChange={(event) => changeSort(event.target.value as SortBy)}
              wrapperClassName="min-[1200px]:w-[170px]"
              className={filterSelect}
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="applications">Sort: Applications</option>
            </Select>
          </div>
        </div>
      </section>

      <section aria-label="Jobs List" className="w-full">
        <div
          className={cn(
            "hidden rounded-t-[12px] bg-ice px-3 py-3 text-[11px] font-semibold leading-snug text-ink min-[1200px]:items-end",
            columns,
          )}
        >
          <span>Job Title</span>
          <span>Department / Category</span>
          <span>Location</span>
          <span>Employment Type</span>
          <span>CTC / Salary</span>
          <span>Experience</span>
          <span>Applications</span>
          <span>Posted Date</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        <div className="divide-y divide-ink/10 border-b border-ink/10 text-[13px]">
          {visibleJobs.map((job) => (
            <JobRow
              key={job.id}
              job={job}
              onSetStatus={updateStatus}
              onArchive={askToConfirm("archive")}
              onDelete={askToConfirm("delete")}
            />
          ))}
          {visibleJobs.length === 0 && (
            <p className="px-3 py-12 text-center text-[14px] text-ink/60">
              {total === 0
                ? "No jobs match these filters."
                : "These jobs will appear here once the jobs API is connected."}
            </p>
          )}
        </div>
      </section>

      <Pagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        shown={visibleJobs.length}
        total={total}
        onPageChange={setPage}
        onPageSizeChange={changePageSize}
      />

      <ConfirmDialog
        open={dialogOpen}
        confirmation={confirmation}
        onClose={() => setDialogOpen(false)}
        onConfirm={confirm}
      />
    </>
  );
}
