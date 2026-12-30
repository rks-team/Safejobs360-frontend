import * as React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUp,
  BriefcaseBusiness,
  ClipboardCheck,
  FileText,
  Plus,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import { adminPaths } from "@/routes/adminPaths";

/* -------------------------------------------------------------------------- */
/* Sample data. TODO: replace with the admin API                              */
/* -------------------------------------------------------------------------- */

const secondaryActions: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Manage Jobs", href: adminPaths.jobs, icon: BriefcaseBusiness },
  { label: "Review Applications", href: adminPaths.applications, icon: FileText },
  { label: "Manage Users", href: adminPaths.users, icon: Users },
];

type MonthValue = { month: string; value: number };

// The last month in each series is still in progress and is drawn lighter/dashed
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toSeries = (values: number[]): MonthValue[] =>
  values.map((value, i) => ({ month: months[i], value }));

const applicationTrend = toSeries([980, 1120, 1260, 1390, 1510, 1180]);
const jobPostingTrend = toSeries([38, 42, 47, 55, 61, 44]);
const registrationTrend = toSeries([820, 910, 1040, 1180, 1320, 960]);

// Totals at the end of each month. The last one is today's total, shown as the big number
const stats: { label: string; icon: LucideIcon; history: MonthValue[] }[] = [
  {
    label: "Total Registered Users",
    icon: Users,
    history: toSeries([7040, 7950, 8990, 10170, 11490, 12450]),
  },
  {
    label: "Active Jobs",
    icon: BriefcaseBusiness,
    history: toSeries([148, 155, 163, 170, 177, 186]),
  },
  {
    label: "Total Applications",
    icon: FileText,
    history: toSeries([2460, 3580, 4840, 6230, 7740, 8920]),
  },
  {
    label: "Shortlisted Candidates",
    icon: ClipboardCheck,
    history: toSeries([620, 745, 880, 1015, 1148, 1240]),
  },
];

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

/* -------------------------------------------------------------------------- */
/* Statistics                                                                 */
/* -------------------------------------------------------------------------- */

// Cell borders for one column, then two, then four from 1200px
const statCellBorders = [
  "border-b sm:border-r min-[1200px]:border-b-0",
  "border-b min-[1200px]:border-b-0 min-[1200px]:border-r",
  "border-b sm:border-b-0 sm:border-r",
  "",
];

/** Small trend line without axes. Hover or tap shows the total for a month */
function StatTrend({ label, data }: { label: string; data: MonthValue[] }) {
  const last = data.length - 1;
  return (
    <div role="img" aria-label={describeSeries(label, data)} className="mt-3">
      <ResponsiveContainer width="100%" height={56}>
        <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 6 }}>
          <YAxis hide domain={[0, "dataMax"]} />
          <Tooltip
            cursor={{ stroke: chartColors.axisLine }}
            content={({ active, payload }) => {
              const point: MonthValue | undefined = payload?.[0]?.payload;
              if (!active || !point) return null;
              return (
                <p className="whitespace-nowrap rounded-[8px] bg-ink px-2 py-1 text-[12px] text-white">
                  {point.month} <span className="font-semibold">{formatNumber(point.value)}</span>
                </p>
              );
            }}
          />
          <Area
            dataKey="value"
            stroke={chartColors.brand}
            strokeWidth={2}
            fill={chartColors.brand}
            fillOpacity={0.1}
            dot={({ cx, cy, index }) =>
              index === last ? (
                <circle key={index} cx={cx} cy={cy} r={4} fill={chartColors.brand} />
              ) : (
                <g key={index} />
              )
            }
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function Statistics() {
  return (
    <section
      aria-label="Statistics"
      className="overflow-hidden rounded-[20px] border border-ink/10 bg-white"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 min-[1200px]:grid-cols-4">
        {stats.map(({ label, icon: Icon, history }, i) => {
          const [previous, current] = history.slice(-2).map(({ value }) => value);
          const growth = (current / previous - 1) * 100;
          const isUp = growth >= 0;
          return (
            <div
              key={label}
              className={cn("min-w-0 border-ink/10 p-[22px]", statCellBorders[i])}
            >
              <div className="flex items-center gap-2 text-[13px] font-medium text-ink/75">
                <Icon aria-hidden="true" className="h-4 w-4 text-brand-icon" />
                {label}
              </div>
              <p className="mt-2.5 font-display text-[34px] font-semibold leading-none tracking-[-0.02em] text-ink">
                {formatNumber(current)}
              </p>
              <div className="mt-2.5 flex items-center gap-1.5 text-[12px]">
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 font-semibold",
                    isUp ? "text-sage" : "text-gold-dark",
                  )}
                >
                  <ArrowUp
                    aria-label={isUp ? "Up" : "Down"}
                    className={cn("h-[13px] w-[13px]", !isUp && "rotate-180")}
                  />
                  {Math.abs(growth).toFixed(1)}%
                </span>
                <span className="text-ink/60">vs end of November</span>
              </div>
              <StatTrend label={label} data={history} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Charts (Recharts): they redraw whenever their data changes                 */
/* -------------------------------------------------------------------------- */

const describeSeries = (title: string, data: MonthValue[]) =>
  `${title}: ${data.map((d) => `${d.month} ${formatNumber(d.value)}`).join(", ")}`;

// Recharts needs plain colours. These match the Tailwind theme
const chartColors = {
  brand: "#1D63EB",
  brandDeep: "#123FA8",
  ink: "#0E1A35",
  ice: "#EEF3FF",
  axisText: "#5E677B",
  axisLine: "#C5CCDA",
  grid: "#E6EBF5",
};

/** Grid, axes and tooltip shared by every chart. unit: "jobs" shows "61 jobs" */
const renderChartBase = (unit: string, axisWidth: number) => (
  <>
    <CartesianGrid vertical={false} stroke={chartColors.grid} />
    <XAxis
      dataKey="month"
      tick={{ fill: chartColors.axisText, fontSize: 12 }}
      tickLine={false}
      axisLine={{ stroke: chartColors.axisLine }}
    />
    <YAxis
      width={axisWidth}
      tick={{ fill: chartColors.axisText, fontSize: 12 }}
      tickLine={false}
      axisLine={false}
      tickFormatter={formatNumber}
    />
    <Tooltip
      cursor={{ fill: chartColors.ice, stroke: chartColors.axisLine }}
      content={({ active, payload }) => {
        const point: MonthValue | undefined = payload?.[0]?.payload;
        if (!active || !point) return null;
        return (
          <div className="rounded-[12px] bg-ink px-3 py-2 text-[12px] leading-normal text-white">
            <p className="text-white/80">{point.month}</p>
            <p className="font-semibold">
              {formatNumber(point.value)} {unit}
            </p>
          </div>
        );
      }}
    />
  </>
);

function TrendChart({ title, data, unit }: { title: string; data: MonthValue[]; unit: string }) {
  // Two lines that meet: solid for finished months, dashed for the month in progress
  const last = data.length - 1;
  const points = data.map((d, i) => ({
    ...d,
    finished: i < last ? d.value : null,
    inProgress: i >= last - 1 ? d.value : null,
  }));
  const line = { stroke: chartColors.brand, strokeWidth: 2, fill: chartColors.brand };

  return (
    <div role="img" aria-label={describeSeries(title, data)}>
      <ResponsiveContainer width="100%" height={270}>
        <AreaChart data={points} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
          {renderChartBase(unit, 46)}
          <Area
            {...line}
            dataKey="finished"
            fillOpacity={0.1}
            dot={{ r: 4, fill: chartColors.brand, fillOpacity: 1 }}
          />
          <Area
            {...line}
            dataKey="inProgress"
            fillOpacity={0.04}
            strokeDasharray="6 5"
            isAnimationActive={false}
            dot={({ cx, cy, index }) =>
              index === last ? (
                <circle
                  key={index}
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill="#fff"
                  stroke={chartColors.brand}
                  strokeWidth={2}
                />
              ) : (
                <g key={index} />
              )
            }
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function MonthlyBarChart({
  title,
  data,
  unit,
  color,
}: {
  title: string;
  data: MonthValue[];
  unit: string;
  color: string;
}) {
  return (
    <div role="img" aria-label={describeSeries(title, data)}>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
          {renderChartBase(unit, 44)}
          <Bar dataKey="value" maxBarSize={28} radius={[4, 4, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={d.month} fill={color} fillOpacity={i === data.length - 1 ? 0.4 : 1} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartCard({
  title,
  description,
  data,
  children,
}: {
  title: string;
  description: string;
  data: MonthValue[];
  children: React.ReactNode;
}) {
  const total = data.reduce((sum, { value }) => sum + value, 0);
  return (
    <div className="min-w-0 rounded-[20px] border border-ink/10 bg-white p-[22px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-[15px] font-semibold text-ink">{title}</h4>
          <p className="mt-0.5 text-[12px] text-ink/60">{description}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {formatNumber(total)}
          </p>
          <p className="mt-1 text-[12px] text-ink/60">in {data.length} months</p>
        </div>
      </div>
      <div className="mt-4 w-full">{children}</div>
    </div>
  );
}

const monthRanges = [3, 6];

function Analytics() {
  const [range, setRange] = React.useState(6);
  const applicationData = applicationTrend.slice(-range);
  const jobPostingData = jobPostingTrend.slice(-range);
  const registrationData = registrationTrend.slice(-range);

  return (
    <section aria-label="Analytics">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className={sectionTitle}>Analytics</h3>
          <p className="mt-1 text-[13px] text-ink/60">
            {range === 6 ? "July" : "October"} to December 2026. December is up to the 22nd.
          </p>
        </div>
        <div role="group" aria-label="Time range" className="flex rounded-full bg-ice p-1">
          {monthRanges.map((months) => (
            <button
              key={months}
              type="button"
              aria-pressed={range === months}
              onClick={() => setRange(months)}
              className={cn(
                "h-8 rounded-full px-4 text-[12px] font-semibold transition-colors",
                range === months ? "bg-brand text-white" : "text-ink hover:bg-white",
              )}
            >
              {months} months
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="min-w-0 md:col-span-2">
          <ChartCard
            title="Application trends"
            description="Applications received per month"
            data={applicationData}
          >
            <TrendChart title="Application trends" data={applicationData} unit="applications" />
          </ChartCard>
        </div>
        <ChartCard
          title="Job posting trends"
          description="New jobs posted per month"
          data={jobPostingData}
        >
          <MonthlyBarChart
            title="Job posting trends"
            data={jobPostingData}
            unit="jobs"
            color={chartColors.brandDeep}
          />
        </ChartCard>
        <ChartCard
          title="Candidate registrations"
          description="New candidates per month"
          data={registrationData}
        >
          <MonthlyBarChart
            title="Candidate registrations"
            data={registrationData}
            unit="candidates"
            color={chartColors.ink}
          />
        </ChartCard>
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
      <SectionHeading title="Recent Job Postings" linkLabel="Manage Jobs" href={adminPaths.jobs} />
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
              <Link to={adminPaths.jobs} aria-label={`View ${job.title}`} className={textLink}>
                View
              </Link>
              <Link to={adminPaths.jobs} aria-label={`Edit ${job.title}`} className={textLink}>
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
        href={adminPaths.applications}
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
                to={adminPaths.applications}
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
        href={adminPaths.users}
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

// The sidebar, top bar and footer line come from AdminLayout
export function AdminDashboard() {
  return (
    <>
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
            to={adminPaths.addJob}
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
    </>
  );
}
