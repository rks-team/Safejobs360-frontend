import * as React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  FileText,
  MapPin,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const heading = "font-display font-semibold tracking-[-0.02em] text-ink";

/* ---------- Statuses ---------- */

const statuses = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Rejected",
] as const;

type Status = (typeof statuses)[number];

const badgeOutline = "border border-ink/15 bg-white";

const statusStyles: Record<Status, { badge: string; dot: string }> = {
  Applied: { badge: badgeOutline, dot: "border-[1.5px] border-brand-icon" },
  "Under Review": { badge: badgeOutline, dot: "bg-brand-deep" },
  Shortlisted: { badge: "bg-sand", dot: "bg-gold" },
  "Interview Scheduled": { badge: "bg-ice", dot: "bg-brand" },
  Rejected: { badge: badgeOutline, dot: "bg-ink/40" },
};

/* ---------- Sample data (replace with API data) ---------- */

// Fixed so the date filter keeps working with the sample dates below.
// Use Date.now() once real applications are loaded.
const today = Date.parse("2026-12-22");

type Application = {
  id: number;
  title: string;
  company: string;
  location: string;
  appliedOn: string; // YYYY-MM-DD
  experience: string;
  ctc: string;
  status: Status;
};

const applications: Application[] = [
  {
    id: 1,
    title: "Relationship Manager, Wealth",
    company: "Aravali Wealth Partners",
    location: "Jaipur",
    appliedOn: "2026-12-18",
    experience: "3–5 years",
    ctc: "₹6–8.5 LPA",
    status: "Interview Scheduled",
  },
  {
    id: 2,
    title: "Credit Officer, MSME Loans",
    company: "Marudhara Capital Finance",
    location: "Jodhpur",
    appliedOn: "2026-12-15",
    experience: "2–4 years",
    ctc: "₹4.5–6 LPA",
    status: "Shortlisted",
  },
  {
    id: 3,
    title: "Branch Sales Executive",
    company: "Navkiran Small Finance Bank",
    location: "Jaipur",
    appliedOn: "2026-12-11",
    experience: "1–3 years",
    ctc: "₹3–4.2 LPA",
    status: "Under Review",
  },
  {
    id: 4,
    title: "Mutual Fund Operations Associate",
    company: "Suvidha Asset Services",
    location: "Mumbai",
    appliedOn: "2026-12-08",
    experience: "2–4 years",
    ctc: "₹4–5.5 LPA",
    status: "Under Review",
  },
  {
    id: 5,
    title: "Insurance Advisor, Health & Life",
    company: "Jeevansetu Insurance",
    location: "Kota",
    appliedOn: "2026-12-02",
    experience: "1–3 years",
    ctc: "₹2.8–4 LPA",
    status: "Rejected",
  },
  {
    id: 6,
    title: "KYC and Compliance Analyst",
    company: "Sahyadri Payments",
    location: "Pune",
    appliedOn: "2026-11-28",
    experience: "2–4 years",
    ctc: "₹4.5–6.5 LPA",
    status: "Interview Scheduled",
  },
  {
    id: 7,
    title: "Equity Research Associate",
    company: "Dhanvriksh Broking",
    location: "Ahmedabad",
    appliedOn: "2026-11-24",
    experience: "1–3 years",
    ctc: "₹4–6 LPA",
    status: "Shortlisted",
  },
  {
    id: 8,
    title: "Home Loan Sales Officer",
    company: "Gharonda Housing Finance",
    location: "Indore",
    appliedOn: "2026-11-19",
    experience: "2–5 years",
    ctc: "₹3.6–5 LPA",
    status: "Under Review",
  },
  {
    id: 9,
    title: "Loan Processing Executive",
    company: "Marudhara Capital Finance",
    location: "Udaipur",
    appliedOn: "2026-11-14",
    experience: "1–3 years",
    ctc: "₹2.8–3.8 LPA",
    status: "Under Review",
  },
  {
    id: 10,
    title: "Wealth Support Associate",
    company: "Pinkcity Securities",
    location: "Jaipur",
    appliedOn: "2026-11-10",
    experience: "1–2 years",
    ctc: "₹3.2–4.5 LPA",
    status: "Shortlisted",
  },
  {
    id: 11,
    title: "Accounts and GST Executive",
    company: "Suvidha Asset Services",
    location: "Jaipur",
    appliedOn: "2026-11-05",
    experience: "2–4 years",
    ctc: "₹3–4.5 LPA",
    status: "Under Review",
  },
  {
    id: 12,
    title: "Collections Officer",
    company: "Navkiran Small Finance Bank",
    location: "Ajmer",
    appliedOn: "2026-10-30",
    experience: "1–3 years",
    ctc: "₹2.6–3.6 LPA",
    status: "Rejected",
  },
];

/* ---------- Helpers ---------- */

const PAGE_SIZE = 8;
const DAY = 24 * 60 * 60 * 1000;

const dateRanges = [
  { value: "30", label: "Applied: last 30 days" },
  { value: "60", label: "Applied: last 60 days" },
  { value: "180", label: "Applied: last 6 months" },
  { value: "all", label: "Applied: any time" },
];

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/* ---------- Sections ---------- */

function Summary() {
  const cards = [
    { label: "Total Applications", value: applications.length, dot: "bg-ink" },
    ...statuses
      .filter((status) => status !== "Applied")
      .map((status) => ({
        label: status,
        value: applications.filter((application) => application.status === status).length,
        dot: statusStyles[status].dot,
      })),
  ];

  return (
    <dl
      aria-label="Applications summary"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5"
    >
      {cards.map(({ label, value, dot }, index) => (
        <div
          key={label}
          className={cn(
            "flex flex-col justify-between rounded-[20px] bg-ice px-4 py-5",
            index === 0 && "col-span-2 sm:col-span-1",
          )}
        >
          <dt className="flex items-center gap-2 text-[13px] font-medium text-ink/60 sm:whitespace-nowrap">
            <span aria-hidden="true" className={cn("h-2 w-2 shrink-0 rounded-full", dot)} />
            {label}
          </dt>
          <dd className={cn(heading, "mt-2 text-[36px] leading-none")}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const columns =
  "xl:grid xl:grid-cols-[minmax(0,1fr)_132px_78px_84px_70px_98px_152px_76px] xl:gap-3";

function ApplicationRow({ application }: { application: Application }) {
  const { title, company, location, appliedOn, experience, ctc, status } = application;
  const { badge, dot } = statusStyles[status];

  // Stacked card on small screens; from xl "contents" + "order" place each part in its column
  return (
    <li className={cn("py-[18px] xl:min-h-[72px] xl:items-center xl:py-3", columns)}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between xl:contents">
        <div className="min-w-0 xl:contents">
          <h3 className={cn(heading, "text-[16px] leading-snug")}>{title}</h3>
          <p className="mt-0.5 text-[13px] text-ink/65 xl:mt-0">{company}</p>
        </div>
        <div className="shrink-0 xl:order-7">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold text-ink",
              badge,
            )}
          >
            <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />
            {status}
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-ink/65 xl:contents">
        <span className="inline-flex items-center gap-1 whitespace-nowrap xl:order-3">
          <MapPin
            aria-hidden="true"
            className="h-4 w-4 text-brand-icon xl:hidden"
            strokeWidth={1.75}
          />
          {location}
        </span>
        <span className="whitespace-nowrap xl:order-4">
          <span className="xl:sr-only">Applied </span>
          {formatDate(appliedOn)}
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap xl:order-5">
          <Briefcase
            aria-hidden="true"
            className="h-4 w-4 text-brand-icon xl:hidden"
            strokeWidth={1.75}
          />
          {experience}
        </span>
        <span className="whitespace-nowrap font-semibold text-ink xl:order-6">{ctc}</span>
      </div>

      <div className="mt-2.5 xl:order-8 xl:mt-0">
        {/* TODO: link to the job details page once it exists */}
        <button
          type="button"
          aria-label={`View details for ${title}`}
          onClick={() => toast.info("Application details aren't available yet.")}
          className="whitespace-nowrap text-[13px] font-semibold text-brand hover:underline"
        >
          View Details
        </button>
      </div>
    </li>
  );
}

function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  const outline = "border border-ink/15 bg-white text-ink hover:bg-ice";
  const disabled = "disabled:pointer-events-none disabled:text-ink/40";

  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={cn(
          "px-3 py-2 text-[13px] font-semibold text-ink hover:text-brand",
          disabled,
        )}
      >
        Previous
      </button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-semibold transition-colors",
            number === page ? "bg-ink text-white" : outline,
          )}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
        className={cn(
          "inline-flex h-10 items-center gap-1 rounded-full px-4 text-[13px] font-semibold transition-colors",
          outline,
          disabled,
        )}
      >
        Next
        <ChevronRight aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
      </button>
    </nav>
  );
}

// Shown when the user has not applied to any jobs
function EmptyState() {
  return (
    <section className="flex flex-col items-center rounded-[28px] bg-ice px-6 py-12 text-center sm:p-12">
      <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white">
        <FileText aria-hidden="true" className="h-8 w-8 text-brand-icon" strokeWidth={1.5} />
      </span>
      <h3 className={cn(heading, "mt-5 text-[26px] leading-tight")}>No applications yet</h3>
      <p className="mt-2 text-[15px] text-ink/65">
        When you apply for a job, you can follow its progress here.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/find-jobs"
          className="inline-flex items-center gap-3 rounded-full bg-brand py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Browse Jobs
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
            <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </span>
        </Link>
        <Link
          to="/saved-jobs"
          className="inline-flex h-[52px] items-center justify-center rounded-full border border-ink/15 bg-white px-6 text-[14px] font-semibold text-ink transition-colors hover:bg-ice"
        >
          View Saved Jobs
        </Link>
      </div>
    </section>
  );
}

function ApplicationsList() {
  const [search, setSearch] = React.useState("");
  const [range, setRange] = React.useState("60");
  const [status, setStatus] = React.useState<Status | "All">("All");
  const [page, setPage] = React.useState(1);

  const query = search.trim().toLowerCase();
  const matches = applications.filter(
    (application) =>
      (status === "All" || application.status === status) &&
      (range === "all" || Date.parse(application.appliedOn) >= today - Number(range) * DAY) &&
      `${application.title} ${application.company}`.toLowerCase().includes(query),
  );

  const pageCount = Math.ceil(matches.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visible = matches.slice(start, start + PAGE_SIZE);

  const clearFilters = () => {
    setSearch("");
    setRange("all");
    setStatus("All");
    setPage(1);
  };

  const field =
    "h-12 w-full rounded-[12px] border border-ink/20 bg-white text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

  return (
    <>
      <section aria-label="Search and filters">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/60"
              strokeWidth={1.75}
            />
            <input
              type="text"
              aria-label="Search by job title or company"
              placeholder="Search by job title or company"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              className={cn(field, "pl-11 pr-4 text-[14px] placeholder:text-ink/50")}
            />
          </div>
          <div className="relative shrink-0 sm:w-[220px]">
            <Calendar
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/60"
              strokeWidth={1.75}
            />
            <select
              aria-label="Filter by application date"
              value={range}
              onChange={(event) => {
                setRange(event.target.value);
                setPage(1);
              }}
              className={cn(
                field,
                "cursor-pointer appearance-none pl-[42px] pr-10 text-[13px] font-medium",
              )}
            >
              {dateRanges.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/60"
              strokeWidth={1.75}
            />
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by application status"
          className="mt-3.5 flex flex-wrap items-center gap-2"
        >
          {(["All", ...statuses] as const).map((option) => {
            const selected = option === status;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setStatus(option);
                  setPage(1);
                }}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] font-semibold transition-colors",
                  selected
                    ? "border-ink bg-ink text-white"
                    : "border-ink/15 bg-white text-ink hover:bg-ice",
                )}
              >
                {option !== "All" && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      selected ? "bg-white" : statusStyles[option].dot,
                    )}
                  />
                )}
                {option === "All" ? "All statuses" : option}
              </button>
            );
          })}
        </div>
      </section>

      {matches.length > 0 ? (
        <section aria-label="Applications">
          <div
            aria-hidden="true"
            className={cn(
              "hidden border-b border-ink/10 pb-2.5 text-[12px] font-semibold text-ink/60 xl:items-end",
              columns,
            )}
          >
            <span>Job Title</span>
            <span>Company</span>
            <span>Location</span>
            <span>Application Date</span>
            <span>Experience</span>
            <span>CTC</span>
            <span>Application Status</span>
            <span>Actions</span>
          </div>
          <ul className="divide-y divide-ink/10 border-b border-ink/10">
            {visible.map((application) => (
              <ApplicationRow key={application.id} application={application} />
            ))}
          </ul>
        </section>
      ) : (
        <section className="rounded-[28px] bg-ice px-6 py-10 text-center">
          <h3 className={cn(heading, "text-[20px] leading-tight")}>
            No applications match your filters
          </h3>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 text-[14px] font-semibold text-brand hover:underline"
          >
            Clear all filters
          </button>
        </section>
      )}

      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p role="status" className="text-[13px] text-ink/60">
          {matches.length > 0
            ? `Showing ${start + 1}–${start + visible.length} of ${matches.length} ${
                matches.length === 1 ? "application" : "applications"
              }`
            : "Showing 0 applications"}
        </p>
        {pageCount > 1 && <Pagination page={page} pageCount={pageCount} onChange={setPage} />}
      </div>
    </>
  );
}

/* ---------- Page ---------- */

// The sidebar, top bar and footer line come from UserLayout
export function MyApplications() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className={cn(heading, "text-[34px] leading-tight")}>My Applications</h2>
        <p className="mt-1 text-[15px] text-ink/65">Track and manage all your job applications.</p>
      </div>

      <Summary />
      {applications.length > 0 ? <ApplicationsList /> : <EmptyState />}
    </div>
  );
}
