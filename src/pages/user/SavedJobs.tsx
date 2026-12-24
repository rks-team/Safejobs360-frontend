import * as React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownWideNarrow,
  ArrowRight,
  Bookmark,
  Briefcase,
  ChevronDown,
  Clock,
  MapPin,
  Search,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const heading = "font-display font-semibold tracking-[-0.02em] text-ink";

/* ---------- Sample data (replace with API data) ---------- */

type SavedJob = {
  id: number;
  title: string;
  company: string;
  description: string;
  category: string;
  location: string;
  experience: string;
  employmentType: string;
  ctc: string;
  savedOn: string; // YYYY-MM-DD
};

const initialJobs: SavedJob[] = [
  {
    id: 1,
    title: "Wealth Relationship Officer",
    company: "Pinkcity Securities",
    description:
      "Look after 150 investor accounts and help families choose mutual funds, bonds and insurance.",
    category: "Wealth Management",
    location: "Jaipur",
    experience: "2–4 years",
    employmentType: "Full-time",
    ctc: "₹4.8–6.5 LPA",
    savedOn: "2026-12-20",
  },
  {
    id: 2,
    title: "Equity Dealer, NISM Certified",
    company: "Dhanvriksh Broking",
    description:
      "Place equity and derivative orders for retail clients and share market updates through the day.",
    category: "Trading",
    location: "Ahmedabad",
    experience: "1–3 years",
    employmentType: "Full-time",
    ctc: "₹3.6–5 LPA",
    savedOn: "2026-12-18",
  },
  {
    id: 3,
    title: "Priority Banking Manager",
    company: "Aravali Wealth Partners",
    description:
      "Manage high-value customers, review their portfolios each quarter and bring in new deposits.",
    category: "Wealth Management",
    location: "Gurugram",
    experience: "3–5 years",
    employmentType: "Full-time",
    ctc: "₹7–9.5 LPA",
    savedOn: "2026-12-16",
  },
  {
    id: 4,
    title: "KYC Operations Analyst",
    company: "Sahyadri Payments",
    description:
      "Check customer documents, clear flagged accounts and keep records ready for RBI audits.",
    category: "Operations",
    location: "Pune",
    experience: "1–3 years",
    employmentType: "Contract, 12 months",
    ctc: "₹3.8–5.2 LPA",
    savedOn: "2026-12-12",
  },
  {
    id: 5,
    title: "Home Loan Credit Officer",
    company: "Gharonda Housing Finance",
    description:
      "Assess home loan files, visit applicants and prepare credit notes for branch approval.",
    category: "Credit & Risk",
    location: "Indore",
    experience: "2–4 years",
    employmentType: "Full-time",
    ctc: "₹4.5–6 LPA",
    savedOn: "2026-12-09",
  },
  {
    id: 6,
    title: "Mutual Fund Support Executive",
    company: "Suvidha Asset Services",
    description:
      "Help investors and distributors with SIP requests, redemptions and account statements.",
    category: "Customer Support",
    location: "Mumbai",
    experience: "0–2 years",
    employmentType: "Full-time",
    ctc: "₹3–4.2 LPA",
    savedOn: "2026-12-05",
  },
];

/* ---------- Helpers ---------- */

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// "Pinkcity Securities" -> "PS"
const getInitials = (company: string) =>
  company
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

const uniqueOptions = (values: string[]) =>
  [...new Set(values)].sort().map((value) => ({ value, label: value }));

const noFilters = { search: "", category: "", location: "", experience: "" };

/* ---------- Components ---------- */

const field =
  "h-12 w-full rounded-[12px] border border-ink/20 bg-white text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

function FilterSelect({
  label,
  value,
  options,
  onChange,
  icon: Icon,
  className,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/60"
          strokeWidth={1.75}
        />
      )}
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          field,
          "cursor-pointer appearance-none truncate pr-9 text-[13px] font-medium sm:text-[14px]",
          Icon ? "pl-[38px]" : "pl-3.5",
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/60"
        strokeWidth={1.75}
      />
    </div>
  );
}

function JobRow({ job, onRemove }: { job: SavedJob; onRemove: () => void }) {
  const meta = [
    { icon: MapPin, text: job.location },
    { icon: Briefcase, text: job.experience },
    { icon: Clock, text: job.employmentType },
    { icon: Bookmark, text: `Saved ${formatDate(job.savedOn)}` },
  ];

  return (
    <li className="flex flex-col gap-4 py-[26px] xl:grid xl:grid-cols-[60px_minmax(0,1fr)_196px] xl:gap-5">
      <div className="flex items-start gap-4 xl:contents">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ice font-display text-[20px] font-semibold text-brand-deep sm:h-[60px] sm:w-[60px]"
        >
          {getInitials(job.company)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className={cn(heading, "text-[21px] leading-snug")}>{job.title}</h3>
          <p className="mt-0.5 text-[14px] font-semibold text-ink/65">{job.company}</p>
          <p className="mt-2 line-clamp-2 max-w-[560px] text-[14px] text-ink/65">
            {job.description}
          </p>
          <ul className="mt-3 flex flex-wrap items-center gap-x-[18px] gap-y-2 text-[13px] text-ink/65">
            {meta.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5">
                <Icon
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-brand-icon"
                  strokeWidth={1.75}
                />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between xl:flex-col xl:items-end">
        <p className={cn(heading, "whitespace-nowrap text-[20px]")}>{job.ctc}</p>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={`Remove ${job.title} from saved jobs`}
            title="Remove from Saved Jobs"
            onClick={onRemove}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink/65 transition-colors hover:bg-ice hover:text-ink"
          >
            <Trash2 aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
          {/* TODO: link to the apply page once it exists */}
          <button
            type="button"
            aria-label={`Apply now for ${job.title}`}
            onClick={() => toast.info("Applying for jobs isn't available yet.")}
            className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-brand px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-hover sm:w-auto"
          >
            Apply Now
          </button>
        </div>
      </div>
    </li>
  );
}

// Shown when the user has no saved jobs
function EmptyState() {
  return (
    <section className="flex flex-col items-center rounded-[28px] bg-ice p-8 text-center sm:p-12">
      <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white">
        <Bookmark aria-hidden="true" className="h-8 w-8 text-brand-icon" strokeWidth={1.5} />
      </span>
      <h3 className={cn(heading, "mt-5 text-[26px] leading-tight")}>No saved jobs yet</h3>
      <p className="mt-2 text-[15px] text-ink/65">
        Tap the bookmark on any job to keep it here for later.
      </p>
      <Link
        to="/find-jobs"
        className="mt-6 inline-flex items-center gap-3 rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Browse Jobs
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
          <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </span>
      </Link>
    </section>
  );
}

/* ---------- Page ---------- */

// The sidebar, top bar and footer line come from UserLayout
export function SavedJobs() {
  const [jobs, setJobs] = React.useState(initialJobs);
  const [filters, setFilters] = React.useState(noFilters);
  const [sort, setSort] = React.useState("newest");

  const setFilter = (name: keyof typeof noFilters) => (value: string) =>
    setFilters((current) => ({ ...current, [name]: value }));

  const query = filters.search.trim().toLowerCase();
  const visibleJobs = jobs
    .filter(
      (job) =>
        `${job.title} ${job.company}`.toLowerCase().includes(query) &&
        (!filters.category || job.category === filters.category) &&
        (!filters.location || job.location === filters.location) &&
        (!filters.experience || job.experience === filters.experience),
    )
    .sort((a, b) =>
      sort === "newest" ? b.savedOn.localeCompare(a.savedOn) : a.savedOn.localeCompare(b.savedOn),
    );

  const removeJob = (job: SavedJob) => {
    setJobs((current) => current.filter(({ id }) => id !== job.id));
    toast(`${job.title} removed from saved jobs`, {
      action: { label: "Undo", onClick: () => setJobs((current) => [...current, job]) },
    });
  };

  // Options come from the full list so a chosen filter never disappears when jobs are removed
  const selects = [
    { name: "category", label: "Job Category", width: "col-span-2 md:col-span-1 xl:w-[150px]" },
    { name: "location", label: "Location", width: "xl:w-[124px]" },
    { name: "experience", label: "Experience", width: "xl:w-[128px]" },
  ] as const;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className={cn(heading, "text-[34px] leading-tight")}>Saved Jobs</h2>
          <p className="mt-1 text-[15px] text-ink/65">
            Your shortlisted opportunities, all in one place.
          </p>
        </div>
        <p
          role="status"
          className="inline-flex items-baseline gap-2.5 self-start rounded-[20px] bg-ice px-[22px] py-[14px] sm:self-auto"
        >
          <span className={cn(heading, "text-[32px] leading-none")}>{jobs.length}</span>
          <span className="text-[14px] font-semibold text-ink/65">
            {jobs.length === 1 ? "saved job" : "saved jobs"}
          </span>
        </p>
      </div>

      {jobs.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <section aria-label="Search and filters" className="rounded-[20px] bg-ice p-4">
            <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center">
              <div className="relative w-full xl:flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/60"
                  strokeWidth={1.75}
                />
                <input
                  type="text"
                  aria-label="Search saved jobs"
                  placeholder="Search saved jobs"
                  value={filters.search}
                  onChange={(event) => setFilter("search")(event.target.value)}
                  className={cn(field, "pl-11 pr-4 text-[14px] placeholder:text-ink/50")}
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[1.25fr_1fr_1fr_212px] xl:contents">
                {selects.map(({ name, label, width }) => (
                  <FilterSelect
                    key={name}
                    label={label}
                    value={filters[name]}
                    onChange={setFilter(name)}
                    options={[
                      { value: "", label },
                      ...uniqueOptions(initialJobs.map((job) => job[name])),
                    ]}
                    className={width}
                  />
                ))}
                <FilterSelect
                  label="Sort by date saved"
                  value={sort}
                  onChange={setSort}
                  icon={ArrowDownWideNarrow}
                  options={[
                    { value: "newest", label: "Date saved: newest" },
                    { value: "oldest", label: "Date saved: oldest" },
                  ]}
                  className="col-span-2 md:col-span-1 xl:w-[212px]"
                />
              </div>
            </div>
          </section>

          {visibleJobs.length > 0 ? (
            <ul
              aria-label="Saved jobs"
              className="divide-y divide-ink/10 border-b border-ink/10"
            >
              {visibleJobs.map((job) => (
                <JobRow key={job.id} job={job} onRemove={() => removeJob(job)} />
              ))}
            </ul>
          ) : (
            <section className="rounded-[28px] bg-ice px-6 py-10 text-center">
              <h3 className={cn(heading, "text-[20px] leading-tight")}>
                No saved jobs match your filters
              </h3>
              <button
                type="button"
                onClick={() => setFilters(noFilters)}
                className="mt-3 text-[14px] font-semibold text-brand hover:underline"
              >
                Clear all filters
              </button>
            </section>
          )}
        </>
      )}
    </div>
  );
}
