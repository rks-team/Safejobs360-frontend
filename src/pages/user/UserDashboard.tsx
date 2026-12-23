import * as React from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  Briefcase,
  ChevronRight,
  Circle,
  FileUp,
  MapPin,
  Pencil,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

const heading = "font-display font-semibold tracking-[-0.02em] text-ink";
const textLink = "font-semibold text-brand hover:underline";

/* ---------- Sample data (replace with API data) ---------- */

const profileCompletion = 80;

const metrics = [
  { label: "Total Applications", value: 12 },
  { label: "Under Review", value: 5 },
  { label: "Shortlisted", value: 3 },
  { label: "Interview Scheduled", value: 1 },
];

type ApplicationStatus = "interview" | "shortlisted" | "review" | "rejected";

const statusStyles: Record<ApplicationStatus, { label: string; pill: string; dot: string }> = {
  interview: { label: "Interview scheduled", pill: "bg-ice", dot: "bg-brand" },
  shortlisted: { label: "Shortlisted", pill: "bg-sand", dot: "bg-gold" },
  review: { label: "Under review", pill: "border border-ink/15 bg-white", dot: "bg-brand-deep" },
  rejected: { label: "Not selected", pill: "border border-ink/15 bg-white", dot: "bg-ink/40" },
};

const applications: {
  title: string;
  company: string;
  appliedOn: string;
  status: ApplicationStatus;
}[] = [
  {
    title: "Relationship Manager, Wealth",
    company: "Aravali Wealth Partners",
    appliedOn: "18 Dec 2026",
    status: "interview",
  },
  {
    title: "Credit Officer, MSME Loans",
    company: "Marudhara Capital Finance",
    appliedOn: "15 Dec 2026",
    status: "shortlisted",
  },
  {
    title: "Branch Sales Executive",
    company: "Navkiran Small Finance Bank",
    appliedOn: "11 Dec 2026",
    status: "review",
  },
  {
    title: "Mutual Fund Operations Associate",
    company: "Suvidha Asset Services",
    appliedOn: "8 Dec 2026",
    status: "review",
  },
  {
    title: "Insurance Advisor, Health & Life",
    company: "Jeevansetu Insurance",
    appliedOn: "2 Dec 2026",
    status: "rejected",
  },
];

const profileSteps = [
  { label: "Upload a newer resume", gain: "+10%" },
  { label: "Add your Class 12 details", gain: "+5%" },
  { label: "Add three more skills", gain: "+5%" },
];

const recommendedJobs = [
  {
    id: "wealth-relationship-officer",
    title: "Wealth Relationship Officer",
    company: "Pinkcity Securities",
    location: "Jaipur",
    experience: "2–4 years",
    ctc: "₹4.8–6.5 LPA",
  },
  {
    id: "priority-banking-executive",
    title: "Priority Banking Executive",
    company: "Navkiran Small Finance Bank",
    location: "Jaipur",
    experience: "2–5 years",
    ctc: "₹4.2–5.8 LPA",
  },
  {
    id: "equity-dealer",
    title: "Equity Dealer, NISM Certified",
    company: "Dhanvriksh Broking",
    location: "Ahmedabad",
    experience: "1–3 years",
    ctc: "₹3.6–5 LPA",
  },
  {
    id: "loan-against-property-executive",
    title: "Loan Against Property Executive",
    company: "Marudhara Capital Finance",
    location: "Udaipur",
    experience: "2–4 years",
    ctc: "₹3.8–5.2 LPA",
  },
];

const quickActions = [
  { label: "Browse new jobs", to: "/find-jobs", icon: Search },
  { label: "Update resume", to: "/my-profile", icon: FileUp },
  { label: "Review saved jobs", to: "/saved-jobs", icon: Bookmark },
  { label: "Edit profile", to: "/my-profile", icon: Pencil },
];

/* ---------- Sections ---------- */

function Overview() {
  return (
    <section aria-label="Overview" className="rounded-[28px] bg-ice p-6 sm:p-7">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-stretch xl:gap-0">
        <div className="flex flex-col justify-between xl:w-[27%] xl:pr-6">
          <div>
            <p className="text-[13px] font-medium text-ink/60">Profile completion</p>
            <p className={cn(heading, "mt-1 text-[40px] leading-none")}>
              {profileCompletion}%
            </p>
            <div
              role="progressbar"
              aria-label="Profile completion"
              aria-valuenow={profileCompletion}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white ring-1 ring-inset ring-ink/10"
            >
              <div
                className="h-full rounded-full bg-gold"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
          </div>
          <Link to="/my-profile" className={cn(textLink, "mt-4 self-start text-[14px]")}>
            Complete your profile
          </Link>
        </div>

        <div aria-hidden="true" className="h-px w-full bg-ink/10 xl:h-auto xl:w-px" />

        <dl className="grid flex-1 grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0 xl:grid-cols-[1.15fr_0.95fr_0.85fr_1.25fr]">
          {metrics.map(({ label, value }, index) => (
            <div
              key={label}
              className={cn(
                "flex flex-col justify-between border-ink/10 px-4",
                index === 0 && "sm:pl-0 xl:pl-4",
                index % 2 === 1 && "border-l",
                index === 2 && "sm:border-l",
              )}
            >
              <dt className="text-[13px] font-medium text-ink/60 xl:whitespace-nowrap">
                {label}
              </dt>
              <dd className={cn(heading, "mt-3 text-[40px] leading-none")}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const applicationColumns =
  "sm:grid sm:grid-cols-[minmax(0,1fr)_110px_172px_90px] sm:items-center sm:gap-4 xl:grid-cols-[minmax(0,1fr)_84px_160px_78px] xl:gap-3";

function RecentApplications() {
  return (
    <section aria-labelledby="recent-applications" className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="recent-applications" className={cn(heading, "text-[26px] leading-tight")}>
          Recent Applications
        </h2>
        <Link to="/my-applications" className={cn(textLink, "shrink-0 text-[14px]")}>
          View all {metrics[0].value}
        </Link>
      </div>

      <div
        aria-hidden="true"
        className={cn(
          "mt-5 hidden border-b border-ink/10 pb-2.5 text-[12px] font-semibold text-ink/60",
          applicationColumns,
        )}
      >
        <span>Job</span>
        <span>Applied on</span>
        <span>Status</span>
      </div>

      <ul className="mt-2 divide-y divide-ink/10 border-b border-ink/10 sm:mt-0">
        {applications.map(({ title, company, appliedOn, status }) => {
          const { label, pill, dot } = statusStyles[status];
          return (
            <li
              key={title}
              className={cn(
                "flex flex-col gap-3 py-4 sm:min-h-[76px] sm:py-3",
                applicationColumns,
              )}
            >
              <div className="min-w-0">
                <h3 className={cn(heading, "text-[16px] leading-snug")}>{title}</h3>
                <p className="mt-0.5 text-[13px] text-ink/65">{company}</p>
              </div>
              <p className="text-[13px] text-ink/60">
                <span className="sm:sr-only">Applied on </span>
                {appliedOn}
              </p>
              <div className="flex items-center justify-between gap-3 sm:contents">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 justify-self-start whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold text-ink",
                    pill,
                  )}
                >
                  <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />
                  {label}
                </span>
                <Link
                  to="/my-applications"
                  aria-label={`View details for ${title}`}
                  className={cn(textLink, "whitespace-nowrap text-[13px] sm:text-right")}
                >
                  View details
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function FinishProfile() {
  return (
    <section aria-labelledby="finish-profile" className="rounded-[28px] bg-ivory p-6">
      <h2 id="finish-profile" className={cn(heading, "text-[20px] leading-tight")}>
        Finish your profile
      </h2>
      <p className="mt-1.5 text-[13px] text-ink/65">Three steps take you to 100%.</p>
      <ul className="mt-4 divide-y divide-ink/10 border-t border-ink/10">
        {profileSteps.map(({ label, gain }) => (
          <li key={label}>
            <Link
              to="/my-profile"
              className="flex items-center justify-between gap-3 py-3.5 transition-opacity hover:opacity-75"
            >
              <span className="flex items-center gap-2.5 text-[14px] font-semibold text-ink">
                <Circle className="h-4 w-4 shrink-0 text-brand-icon" strokeWidth={1.75} />
                {label}
              </span>
              <span className="shrink-0 text-[13px] font-semibold text-ink/60">{gain}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function QuickActions() {
  return (
    <section aria-labelledby="quick-actions">
      <h2 id="quick-actions" className={cn(heading, "text-[20px] leading-tight")}>
        Quick actions
      </h2>
      <ul className="mt-3 divide-y divide-ink/10 border-b border-ink/10">
        {quickActions.map(({ label, to, icon: Icon }) => (
          <li key={label}>
            <Link
              to={to}
              className="flex items-center justify-between py-3.5 transition-opacity hover:opacity-75"
            >
              <span className="flex items-center gap-3 text-[14px] font-semibold text-ink">
                <Icon className="h-5 w-5 text-brand-icon" strokeWidth={1.75} />
                {label}
              </span>
              <ChevronRight className="h-[18px] w-[18px] text-ink/60" strokeWidth={1.75} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const jobColumns =
  "md:grid md:grid-cols-[minmax(0,1fr)_100px_100px_125px_140px] md:items-center md:gap-3 xl:grid-cols-[minmax(0,1fr)_130px_130px_145px_144px] xl:gap-4";

function RecommendedJobs() {
  const [savedJobs, setSavedJobs] = React.useState<string[]>(["equity-dealer"]);

  const toggleSaved = (id: string) =>
    setSavedJobs((saved) =>
      saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id],
    );

  return (
    <section aria-labelledby="recommended-jobs">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 id="recommended-jobs" className={cn(heading, "text-[26px] leading-tight")}>
            Recommended Jobs
          </h2>
          <p className="mt-1 text-[14px] text-ink/65">
            Based on your skills and Jaipur location.
          </p>
        </div>
        <Link to="/find-jobs" className={cn(textLink, "shrink-0 self-start text-[14px] sm:self-auto")}>
          See all jobs
        </Link>
      </div>

      <div
        aria-hidden="true"
        className={cn(
          "mt-6 hidden border-b border-ink/10 pb-2.5 text-[12px] font-semibold text-ink/60",
          jobColumns,
        )}
      >
        <span>Job</span>
        <span>Location</span>
        <span>Experience</span>
        <span>CTC</span>
      </div>

      <ul className="mt-2 divide-y divide-ink/10 border-b border-ink/10 md:mt-0">
        {recommendedJobs.map(({ id, title, company, location, experience, ctc }) => {
          const saved = savedJobs.includes(id);
          return (
            <li
              key={id}
              className={cn("flex flex-col gap-4 py-5 md:min-h-[92px] md:py-4", jobColumns)}
            >
              <div className="min-w-0">
                <h3 className={cn(heading, "text-[19px] leading-snug")}>{title}</h3>
                <p className="mt-0.5 text-[13px] text-ink/65">{company}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink/65 md:contents">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-icon" strokeWidth={1.75} />
                  {location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-brand-icon" strokeWidth={1.75} />
                  {experience}
                </span>
                <span className={cn(heading, "whitespace-nowrap text-[18px]")}>{ctc}</span>
              </div>
              <div className="flex items-center gap-2.5 md:justify-end">
                <button
                  type="button"
                  aria-label={`Save ${title}`}
                  aria-pressed={saved}
                  onClick={() => toggleSaved(id)}
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white transition-colors hover:bg-ice",
                    saved ? "text-brand" : "text-brand-icon",
                  )}
                >
                  <Bookmark
                    className={cn("h-5 w-5", saved && "fill-current")}
                    strokeWidth={1.75}
                  />
                </button>
                <Link
                  to="/find-jobs"
                  aria-label={`Apply for ${title}`}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-brand px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-hover md:flex-initial"
                >
                  Apply
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Page ---------- */

// The sidebar, top bar and footer line come from UserLayout
export function UserDashboard() {
  return (
    <>
      <Overview />

      <div className="flex flex-col gap-10 xl:flex-row xl:items-start">
        <RecentApplications />
        <div className="grid w-full shrink-0 gap-8 md:grid-cols-2 xl:w-[290px] xl:grid-cols-1">
          <FinishProfile />
          <QuickActions />
        </div>
      </div>

      <RecommendedJobs />
    </>
  );
}
