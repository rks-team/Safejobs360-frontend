import * as React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  Info,
  MapPin,
  MessageSquare,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import {
  formatDate,
  formatExperience,
  formatPay,
  jobs,
  matchesText,
  type Job,
} from "@/data/jobs";
import { cn } from "@/lib/utils";

const heading = "font-display font-semibold tracking-[-0.02em]";

/* ---------- List of jobs (large screens) ---------- */

function JobLink({ job, active }: { job: Job; active: boolean }) {
  const ref = React.useRef<HTMLAnchorElement>(null);

  // Bring the open job into view when the page is opened from a link
  React.useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <Link
      ref={ref}
      to={`/find-jobs/${job.id}`}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block border-l-4 px-5 py-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand",
        active ? "border-brand bg-white" : "border-transparent hover:bg-white/60",
      )}
    >
      <span className={cn(heading, "block text-[18px] leading-snug")}>{job.title}</span>
      <span className="mt-0.5 block text-[13.5px] text-ink/65">{job.company}</span>
      <span className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] text-ink/75">
        <span className="flex items-center gap-1.5">
          <MapPin
            aria-hidden="true"
            className="h-[17px] w-[17px] text-brand-icon"
            strokeWidth={1.75}
          />
          {job.location}
        </span>
        <span className="flex items-center gap-1.5">
          <Briefcase
            aria-hidden="true"
            className="h-[17px] w-[17px] text-brand-icon"
            strokeWidth={1.75}
          />
          {formatExperience(job)}
        </span>
        <span className="w-full font-semibold text-ink xl:ml-auto xl:w-auto">{formatPay(job)}</span>
      </span>
    </Link>
  );
}

function JobList({ activeId }: { activeId?: number|string}) {
  const [query, setQuery] = React.useState("");
  const results = jobs.filter((job) =>
    matchesText([job.title, job.company, job.location, ...job.skills].join(" "), query),
  );

  return (
    <aside
      aria-label="All jobs"
      className="hidden w-[400px] shrink-0 bg-ice pl-[76px] lg:block xl:w-[470px]"
    >
      {/* Stays in place below the header and scrolls on its own */}
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col">
        <div className="flex items-center gap-3 border-b border-ink/10 px-6 py-5">
          <label className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full border border-transparent bg-white px-4 focus-within:border-brand">
            <Search
              aria-hidden="true"
              className="h-[18px] w-[18px] shrink-0 text-brand-icon"
              strokeWidth={1.75}
            />
            <input
              type="text"
              aria-label="Search jobs"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Job title, skill or city"
              className="w-full min-w-0 bg-transparent text-[14px] outline-none placeholder:text-ink/60"
            />
          </label>
          <Link
            to="/find-jobs"
            aria-label="All filters on the Find Jobs page"
            title="All filters"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white transition-colors hover:text-brand"
          >
            <SlidersHorizontal
              aria-hidden="true"
              className="h-[18px] w-[18px]"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        {/* TODO: say "jobs" once live jobs replace the sample data */}
        <p role="status" className="border-b border-ink/10 px-6 py-3 text-[13.5px] text-ink/70">
          <strong className="font-semibold text-ink">{results.length}</strong> preview{" "}
          {results.length === 1 ? "listing" : "listings"}
        </p>

        {results.length > 0 ? (
          <ul className="min-h-0 flex-1 divide-y divide-ink/10 overflow-y-auto overscroll-contain">
            {results.map((job) => (
              <li key={job.id}>
                <JobLink job={job} active={job.id === activeId} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-6 py-8 text-[15px] leading-[1.6] text-ink/70">
            No jobs match your search. Try another title, skill or city.
          </p>
        )}
      </div>
    </aside>
  );
}

/* ---------- Details of one job ---------- */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className={cn(heading, "mb-3.5 text-[24px] leading-tight")}>{title}</h2>
      {children}
    </section>
  );
}

function DashList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-[16px] leading-[1.55] text-ink/80">
          <span aria-hidden="true" className="mt-[11px] h-[3px] w-3 shrink-0 bg-gold" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Details({
  job,
  saved,
  onToggleSaved,
}: {
  job: Job;
  saved: boolean;
  onToggleSaved: () => void;
}) {
  const facts = [
    { label: "Location", value: job.location },
    { label: "Experience", value: formatExperience(job) },
    { label: "Type", value: `${job.type}, ${job.mode.toLowerCase()}` },
    { label: "Apply by", value: formatDate(job.applyBy) },
  ];

  return (
    <article>
      <h1
        className={cn(
          heading,
          "text-balance text-[34px] leading-[1.1] sm:text-[38px] xl:text-[42px]",
        )}
      >
        {job.title}
      </h1>
      <p className="mt-2.5 text-[15.5px] text-ink/70">
        {job.company}, posted {formatDate(job.postedOn)}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <p className={cn(heading, "text-[30px] leading-tight")}>{formatPay(job)}</p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={saved}
            onClick={onToggleSaved}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border-2 px-5 py-3 text-[15px] font-semibold transition-colors hover:border-brand hover:text-brand",
              saved ? "border-brand text-brand" : "border-ink",
            )}
          >
            <Bookmark
              aria-hidden="true"
              className={cn("h-[18px] w-[18px]", saved && "fill-current")}
              strokeWidth={1.75}
            />
            Save job
          </button>
          {/* TODO: link to the apply page once it exists */}
          <button
            type="button"
            onClick={() => toast.info("Applying for jobs isn't available yet.")}
            className="inline-flex items-center gap-4 rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            Apply now
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
              <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-y-4 border-y border-ink/15 py-4 xl:grid-cols-4">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="pr-3 even:border-l even:border-ink/15 even:pl-5 xl:border-l xl:border-ink/15 xl:pl-5 xl:first:border-l-0 xl:first:pl-0"
          >
            <dt className="text-[13px] text-ink/65">{label}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 space-y-8">
        <Section title="About the job">
          <div className="space-y-3 text-pretty text-[16px] leading-[1.65] text-ink/80">
            {job.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>
        <Section title="What you will do">
          <DashList items={job.duties} />
        </Section>
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <Section title="What you need">
            <DashList items={job.needs} />
          </Section>
          <div className="space-y-8">
            <Section title="Skills">
              <ul className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-ice px-4 py-1.5 text-[14px] font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Section>
            <Section title="Good to have">
              <DashList items={job.goodToHave} />
            </Section>
          </div>
        </div>
      </div>

      {/* TODO: remove this notice once live jobs replace the sample data */}
      <p className="mt-10 flex gap-3 rounded-2xl bg-ivory px-5 py-4 text-[14px] leading-[1.55] text-ink/75">
        <Info
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
          strokeWidth={1.75}
        />
        {/* <span>
          <strong className="font-semibold text-ink">Preview listing.</strong> This sample job shows
          how the page will look. It is not a real opening, and the pay and dates are examples.
        </span> */}
      </p>
    </article>
  );
}

/* ---------- Page ---------- */

// The header and footer come from PublicLayout
export function JobDetails() {
  const { id } = useParams();
  const [savedIds, setSavedIds] = React.useState<(number|string)[]>([]);
  const job = jobs.find((item) => String(item.id) === id);

  // Start each job at the top
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    // The left half is tinted so the list's colour reaches the edge of wide screens
    <div className="relative bg-white text-ink lg:before:absolute lg:before:inset-y-0 lg:before:left-0 lg:before:w-1/2 lg:before:bg-ice">
      <div className="relative mx-auto max-w-[1440px] lg:flex">
        <JobList activeId={job?.id} />

        <div className="min-w-0 flex-1 bg-white px-6 pb-16 pt-8 lg:min-h-[calc(100svh-4rem)] lg:px-10 lg:pt-10 xl:pl-12 xl:pr-[100px]">
          <Link
            to="/find-jobs"
            className="mb-6 inline-flex items-center gap-2 text-[14px] font-semibold text-ink/70 transition-colors hover:text-brand lg:hidden"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            All jobs
          </Link>

          {job ? (
            <Details
              job={job}
              saved={savedIds.includes(job.id)}
              onToggleSaved={() =>
                setSavedIds((ids) =>
                  ids.includes(job.id) ? ids.filter((item) => item !== job.id) : [...ids, job.id],
                )
              }
            />
          ) : (
            <div className="py-10">
              <h1 className={cn(heading, "text-[34px] leading-[1.1]")}>We can't find this job</h1>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.6] text-ink/70">
                It may have closed, or the link may be wrong.
              </p>
              <Link
                to="/find-jobs"
                className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
              >
                See all jobs
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* TODO: open the chat */}
      <button
        type="button"
        aria-label="Open chat"
        onClick={() => toast.info("Chat isn't available yet.")}
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-lg ring-1 ring-white/30 transition-colors hover:bg-brand-deep"
      >
        <MessageSquare aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
      </button>
    </div>
  );
}
