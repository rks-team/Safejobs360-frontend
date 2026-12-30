import * as React from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  Briefcase,
  ChevronDown,
  Clock,
  Info,
  Laptop,
  MapPin,
  MessageSquare,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import {
  formatDate,
  formatExperience,
  formatPay,
  // jobs,
  matchesText,
  type Job,
} from "@/data/jobs";
import { cn } from "@/lib/utils";
import {api} from "@/lib/api";
import {JOBS} from "@/lib/url";

type BackendJob = {
  _id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  jobType: string;
  mode: string;
  education: string;
  skills: string[];
  minExperience: number;
  maxExperience: number;
  minCtc?: number;
  maxCtc?: number;
  description: string;
  createdAt: string;
};

function toPageJob(job: BackendJob): Job {
  return {
    id: job._id,
    title: job.title,
    company: job.company,
    category: job.category,
    location: job.location,
    type: job.jobType,
    mode: job.mode,
    education: job.education,
    skills: job.skills,
    experience: [job.minExperience, job.maxExperience],
    ctc: job.minCtc && job.maxCtc ? [job.minCtc, job.maxCtc] : undefined,
    description: job.description,
    postedOn: job.createdAt,
    applyBy: "",
    about: [],
    duties: [],
    needs: [],
    goodToHave: [],
  };
}

const wrap = "mx-auto w-full max-w-[1440px] px-6 lg:px-[100px]";
const heading = "font-display font-semibold tracking-[-0.02em]";
const select =
  "h-10 w-full cursor-pointer appearance-none border border-ink/15 bg-white text-[14px] text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

/* ---------- Search and filter options ---------- */

const searchFields = [
  {
    id: "title",
    label: "Job title or keywords",
    placeholder: "e.g. Credit officer, audit",
    icon: Briefcase,
  },
  { id: "skills", label: "Skills", placeholder: "e.g. Tally, NISM, Excel", icon: Sparkles },
  { id: "location", label: "Location", placeholder: "City or town", icon: MapPin },
] as const;

// const categories = [
//   "Banking & lending",
//   "Stock broking & wealth",
//   "Insurance",
//   "Accounts & taxation",
//   "Sales & business development",
//   "Customer support",
//   "Data & operations",
//   "Training & education",
// ];
// const locations = [...new Set(jobs.map((job) => job.location))].sort();
const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const workModes = ["On-site", "Remote", "Hybrid"];
const educationLevels = ["12th pass", "Diploma", "Graduate", "Postgraduate", "CA / CS / CMA"];

const formatLakh = (value: number) => `₹${value} LPA`;
const formatYears = (value: number) => `${value} ${value === 1 ? "year" : "years"}`;

const sortOptions = [
  { value: "relevant", label: "Sort: Most relevant" },
  { value: "latest", label: "Sort: Latest" },
  { value: "ctc", label: "Sort: Highest CTC" },
];

type Range = { min: number | null; max: number | null };
const anyRange: Range = { min: null, max: null };

const noSearch = { title: "", skills: "", location: "" };
const noFilters = {
  categories: [] as string[],
  locations: [] as string[],
  ctc: anyRange,
  experience: anyRange,
  types: [] as string[],
  modes: [] as string[],
  education: [] as string[],
};

type SearchValues = typeof noSearch;
type Filters = typeof noFilters;

const PAGE_SIZE = 5;

/* ---------- Helpers ---------- */

const matchesAny = (selected: string[], value: string) =>
  selected.length === 0 || selected.includes(value);

// True when the job's range overlaps the chosen one
const matchesRange = ([low, high]: [number, number], { min, max }: Range) =>
  (min === null || high >= min) && (max === null || low <= max);

const matchesJob = (job: Job, search: SearchValues, filters: Filters) =>
  matchesText(
    [job.title, job.company, job.category, job.description, ...job.skills].join(" "),
    search.title,
  ) &&
  matchesText(job.skills.join(" "), search.skills) &&
  matchesText(job.location, search.location) &&
  matchesAny(filters.categories, job.category) &&
  matchesAny(filters.locations, job.location) &&
 
  (job.ctc
  ? matchesRange(job.ctc, filters.ctc)
  : filters.ctc.min === null && filters.ctc.max === null)  &&
  matchesRange(job.experience, filters.experience) &&
  matchesAny(filters.types, job.type) &&
  matchesAny(filters.modes, job.mode) &&
  matchesAny(filters.education, job.education);

function sortJobs(list: Job[], sort: string) {
  if (sort === "latest") return [...list].sort((a, b) => b.postedOn.localeCompare(a.postedOn));
  if (sort === "ctc")
  return [...list].sort((a, b) => (b.ctc?.[1] ?? 0) - (a.ctc?.[1] ?? 0));
  // if (sort === "ctc") return [...list].sort((a, b) => b.ctc[1] - a.ctc[1]);
   return list;
}

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

const countFilters = ({ ctc, experience, ...lists }: Filters) =>
  Object.values(lists).flat().length +
  [ctc.min, ctc.max, experience.min, experience.max].filter((value) => value !== null).length;

/* ---------- Title band and search ---------- */

function TitleBand({ onSearch }: { onSearch: (values: SearchValues) => void }) {
  const [values, setValues] = React.useState(noSearch);

  return (
    <section className="w-full bg-midnight pb-12 pt-14 lg:pb-14 lg:pt-20">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-5 xl:flex-row xl:gap-10">
          <div>
            <div className="mb-5 h-[3px] w-14 bg-gold" />
            <h1
              className={cn(
                heading,
                "text-[40px] leading-[1.1] text-white sm:text-[48px] lg:text-[56px] xl:whitespace-nowrap",
              )}
            >
              Find Your Next Opportunity
            </h1>
          </div>
          <p className="max-w-[600px] text-[17px] leading-[1.55] text-white/75 xl:max-w-[470px] xl:pt-5 xl:text-[18px]">
            Browse openings in banking, broking, insurance and accounts. Narrow them down by pay,
            experience, work mode and qualification.
          </p>
        </div>

        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSearch(values);
          }}
          className="mt-9 grid gap-4 rounded-[28px] bg-white p-5 shadow-nav-pill md:grid-cols-3 xl:mt-11 xl:grid-cols-[1fr_1fr_1fr_auto] xl:items-center xl:gap-0 xl:py-4 xl:pl-8 xl:pr-4"
        >
          {searchFields.map(({ id, label, placeholder, icon: Icon }) => (
            <label
              key={id}
              className="flex min-w-0 cursor-text items-center gap-3.5 rounded-2xl border border-ink/10 px-4 py-2.5 focus-within:border-brand xl:rounded-none xl:border-y-0 xl:border-l-0 xl:px-6 xl:py-1 xl:first:pl-0 xl:focus-within:border-ink/10 xl:[&:nth-child(3)]:border-r-0"
            >
              <Icon
                aria-hidden="true"
                className="h-[22px] w-[22px] shrink-0 text-brand-icon"
                strokeWidth={1.75}
              />
              <span className="min-w-0 flex-1">
                <span className="mb-0.5 block text-[12px] font-medium leading-tight text-ink/60">
                  {label}
                </span>
                <input
                  type="text"
                  value={values[id]}
                  onChange={(event) => setValues({ ...values, [id]: event.target.value })}
                  placeholder={placeholder}
                  className="w-full bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/45"
                />
              </span>
            </label>
          ))}
          <button
            type="submit"
            className="flex h-14 items-center justify-between gap-4 rounded-full bg-brand pl-7 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep md:col-span-3 xl:col-span-1"
          >
            Search Jobs
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
              <Search aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------- Filters ---------- */

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-ink/10 py-5 last:border-b-0 last:pb-0">
      <legend className="float-left mb-3.5 w-full text-[15px] font-semibold text-ink">
        {title}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

const VISIBLE_OPTIONS = 5;

function CheckboxGroup({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  const [expanded, setExpanded] = React.useState(false);
  // A ticked option stays visible when the list is shortened
  const visible = options.filter(
    (option, index) => expanded || index < VISIBLE_OPTIONS || selected.includes(option),
  );

  return (
    <FilterGroup title={title}>
      <div className="space-y-2.5">
        {visible.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2.5 text-[14px] text-ink/75"
          >
            <Checkbox
              checked={selected.includes(option)}
              onCheckedChange={() => onChange(toggle(selected, option))}
              className="h-[18px] w-[18px] rounded-[5px] border-ink/25 bg-white data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=checked]:text-white"
            />
            {option}
          </label>
        ))}
      </div>
      {options.length > VISIBLE_OPTIONS && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
          className="mt-3 text-[13px] font-semibold text-brand hover:underline"
        >
          {expanded ? "Show fewer" : `Show all ${options.length}`}
        </button>
      )}
    </FilterGroup>
  );
}

function RangeGroup({
  title,
  minOptions,
  maxOptions,
  format,
  value,
  onChange,
}: {
  title: string;
  minOptions: number[];
  maxOptions: number[];
  format: (value: number) => string;
  value: Range;
  onChange: (value: Range) => void;
}) {
  const { min, max } = value;
  const fields = [
    {
      key: "min",
      label: "Minimum",
      options: minOptions,
      isDisabled: (option: number) => max !== null && option > max,
    },
    {
      key: "max",
      label: "Maximum",
      options: maxOptions,
      isDisabled: (option: number) => min !== null && option < min,
    },
  ] as const;

  return (
    <FilterGroup title={title}>
      <div className="grid grid-cols-2 gap-3">
        {fields.map(({ key, label, options, isDisabled }) => (
          <label key={key} className="block min-w-0">
            <span className="mb-1.5 block text-[12px] text-ink/60">{label}</span>
            <span className="relative block">
              <select
                aria-label={`${label} ${title}`}
                value={value[key] ?? ""}
                onChange={(event) =>
                  onChange({
                    ...value,
                    [key]: event.target.value === "" ? null : Number(event.target.value),
                  })
                }
                className={cn(select, "rounded-[12px] pl-3 pr-8")}
              >
                <option value="">Any</option>
                {options.map((option) => (
                  <option key={option} value={option} disabled={isDisabled(option)}>
                    {format(option)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
                strokeWidth={1.75}
              />
            </span>
          </label>
        ))}
      </div>
    </FilterGroup>
  );
}

function FilterPanel({
  locations,
  categories,
  filters,
  onChange,
}: {
  locations : string[],
  categories : string[],
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const [open, setOpen] = React.useState(false); // phones and tablets only
  const count = countFilters(filters);
  const update = (changes: Partial<Filters>) => onChange({ ...filters, ...changes });

  return (
    <aside aria-label="Job filters" className="w-full shrink-0 lg:w-[280px]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="job-filters"
        onClick={() => setOpen((current) => !current)}
        className="flex h-12 w-full items-center gap-2.5 rounded-full bg-ice px-5 text-[15px] font-semibold text-ink lg:hidden"
      >
        <SlidersHorizontal aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
        Filters{count > 0 && ` (${count})`}
        <ChevronDown
          aria-hidden="true"
          className={cn("ml-auto h-5 w-5 transition-transform", open && "rotate-180")}
          strokeWidth={1.75}
        />
      </button>

      <div
        id="job-filters"
        className={cn("mt-3 rounded-[28px] bg-ice p-6 lg:mt-0 lg:block lg:p-7", !open && "hidden")}
      >
        <div className="flex items-baseline justify-between">
          <h2 className={cn(heading, "text-[20px] text-ink")}>Filters</h2>
          <button
            type="button"
            disabled={count === 0}
            onClick={() => onChange(noFilters)}
            className="text-[13px] font-medium text-ink/60 transition-colors enabled:hover:text-ink disabled:opacity-60"
          >
            Clear all filters
          </button>
        </div>

        <CheckboxGroup
          title="Job category"
          options={categories}
          selected={filters.categories}
          onChange={(selected) => update({ categories: selected })}
        />
        <CheckboxGroup
          title="Location"
          options={locations}
          selected={filters.locations}
          onChange={(selected) => update({ locations: selected })}
        />
        <RangeGroup
          title="CTC per year"
          minOptions={[2, 4, 6]}
          maxOptions={[5, 8, 12]}
          format={formatLakh}
          value={filters.ctc}
          onChange={(ctc) => update({ ctc })}
        />
        <RangeGroup
          title="Experience"
          minOptions={[0, 1, 2]}
          maxOptions={[2, 5, 10]}
          format={formatYears}
          value={filters.experience}
          onChange={(experience) => update({ experience })}
        />
        <CheckboxGroup
          title="Employment type"
          options={employmentTypes}
          selected={filters.types}
          onChange={(selected) => update({ types: selected })}
        />
        <FilterGroup title="Work mode">
          <div className="flex flex-wrap gap-2">
            {workModes.map((mode) => {
              const active = filters.modes.includes(mode);
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ modes: toggle(filters.modes, mode) })}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors hover:border-brand",
                    active ? "border-brand bg-brand text-white" : "border-ink/15 bg-white text-ink",
                  )}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </FilterGroup>
        <CheckboxGroup
          title="Education"
          options={educationLevels}
          selected={filters.education}
          onChange={(selected) => update({ education: selected })}
        />
      </div>
    </aside>
  );
}

/* ---------- Results ---------- */

function JobRow({
  job,
  saved,
  onToggleSaved,
}: {
  job: Job;
  saved: boolean;
  onToggleSaved: () => void;
}) {
  const meta = [
    { icon: MapPin, text: job.location },
    { icon: Briefcase, text: formatExperience(job) },
    { icon: Clock, text: job.type },
    { icon: Laptop, text: job.mode },
  ];

  return (
    <li className="flex flex-col justify-between gap-5 py-7 xl:flex-row xl:gap-8 xl:px-5">
      <div className="min-w-0 flex-1">
        <h2 className={cn(heading, "text-[23px] leading-snug")}>{job.title}</h2>
        <p className="mt-1 text-[14px] text-ink/60">
          {job.company} • Posted {formatDate(job.postedOn)}
        </p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-ink/75">
          {meta.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5">
              <Icon
                aria-hidden="true"
                className="h-[18px] w-[18px] shrink-0 text-brand-icon"
                strokeWidth={1.75}
              />
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[660px] text-[15px] leading-[1.6] text-ink/65">
          {job.description}
        </p>
        <ul aria-label="Skills" className="mt-4 flex flex-wrap items-center gap-2">
          {job.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-ink/15 px-3 py-1 text-[12px] font-medium text-ink/75"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex shrink-0 flex-wrap items-end justify-between gap-4 xl:flex-col">
        <p className={cn(heading, "text-[21px] leading-snug xl:text-right")}>
          {/* <span className="mb-0.5 block font-sans text-[12px] font-medium tracking-normal text-ink/60">
            CTC
          </span> */}
        
       {job.ctc && (
         <span className="mb-0.5 block font-sans text-[12px] font-medium tracking-normal text-ink/60">
          CTC
         </span>
          )}
          {formatPay(job)}
        </p>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={`Bookmark ${job.title}`}
            aria-pressed={saved}
            onClick={onToggleSaved}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-brand hover:text-brand",
              saved ? "border-brand text-brand" : "border-ink/15 text-ink/65",
            )}
          >
            <Bookmark
              aria-hidden="true"
              className={cn("h-5 w-5", saved && "fill-current")}
              strokeWidth={1.75}
            />
          </button>
          <Link
            to={`/find-jobs/${job.id}`}
            aria-label={`View details for ${job.title}`}
            className="whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            View details
          </Link>
        </div>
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
  const stepButton =
    "px-3 py-2 text-[14px] font-medium text-ink transition-colors enabled:hover:text-brand disabled:cursor-not-allowed disabled:text-ink/35";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1 sm:gap-2">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={stepButton}
      >
        ‹ Previous
      </button>
      {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full text-[14px] transition-colors",
            number === page
              ? "bg-ink font-semibold text-white"
              : "font-medium text-ink/70 hover:bg-ice",
          )}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
        className={stepButton}
      >
        Next ›
      </button>
    </nav>
  );
}

/* ---------- Page ---------- */

// The header and footer come from PublicLayout
export function FindJobs() {
  const [search, setSearch] = React.useState(noSearch);
  const [filters, setFilters] = React.useState(noFilters);
  const [sort, setSort] = React.useState("relevant");
  const [page, setPage] = React.useState(1);
  const [savedIds, setSavedIds] = React.useState<(number | string)[]>([]);
  const[jobs,setJobs]= React.useState<Job[]>([]);
  const [searchKey, setSearchKey] = React.useState(0); // changing it empties the search boxes
  const resultsRef = React.useRef<HTMLElement>(null);

  // Start at the top when opened from a link further down another page
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  React.useEffect(()=>{
    async function loadJobs (){
      try{
        const response = await api.get(JOBS.all);
        setJobs(response.data.jobs.map(toPageJob))
      }catch{
        toast.error("Could not load to jobs");
      }
    }
    loadJobs();
  },[]);
  const locations = [...new Set(jobs.map((job)=>job.location))].sort();
  const categories = [...new Set(jobs.map((job=>job.category)))].sort();

  const results = sortJobs(
    jobs.filter((job) => matchesJob(job, search, filters)),
    sort,
  );
  const pageCount = Math.ceil(results.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visibleJobs = results.slice(start, start + PAGE_SIZE);

  const showResults = () => {
    resultsRef.current?.scrollIntoView();
  };

  const clearEverything = () => {
    setSearch(noSearch);
    setSearchKey((key) => key + 1);
    setFilters(noFilters);
    setPage(1);
  };

  return (
    <div className="bg-white text-ink">
      <TitleBand
        key={searchKey}
        onSearch={(values) => {
          setSearch(values);
          setPage(1);
          showResults();
        }}
      />

      <div
        className={cn(
          wrap,
          "flex flex-col items-start gap-7 pb-20 pt-10 lg:flex-row lg:gap-10 lg:pb-[112px] lg:pt-14",
        )}
      >
        <FilterPanel
        locations = {locations}
        categories = {categories}
          filters={filters}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
        />

        <section
          ref={resultsRef}
          aria-label="Job results"
          className="w-full min-w-0 flex-1 scroll-mt-24"
        >
          {/* TODO: remove this notice once live jobs replace the sample data */}
          {/* <div className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-ivory px-5 py-4">
            <Info
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
              strokeWidth={1.75}
            />
            <p className="text-[14px] leading-[1.55] text-ink/75">
              <strong className="font-semibold text-ink">Preview listings.</strong> These sample
              openings show how the page will look. Companies are described, not named, and the CTC
              figures are examples. Live jobs will replace them.
            </p>
          </div> */}

          <div className="mt-7 flex flex-col justify-between gap-4 border-b border-ink/10 pb-5 sm:flex-row sm:items-center">
            <p role="status" className="text-[15px] text-ink/65">
              {results.length > 0 ? (
                <>
                  Showing{" "}
                  <strong className="font-semibold text-ink">
                    {start + 1}–{start + visibleJobs.length}
                  </strong>{" "}
                  of <strong className="font-semibold text-ink">{results.length}</strong> preview{" "}
                  {results.length === 1 ? "listing" : "listings"}
                </>
              ) : (
                "No matching listings"
              )}
            </p>
            <div className="relative shrink-0">
              <select
                aria-label="Sort jobs"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setPage(1);
                }}
                className={cn(select, "rounded-full pl-5 pr-10 font-medium")}
              >
                {sortOptions.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/65"
                strokeWidth={1.75}
              />
            </div>
          </div>

          {results.length > 0 ? (
            <ul className="divide-y divide-ink/10 border-b border-ink/10">
              {visibleJobs.map((job) => (
                <JobRow
                  key={job.id}
                  job={job}
                  saved={savedIds.includes(job.id)}
                  onToggleSaved={() =>
                    setSavedIds((ids) =>
                      ids.includes(job.id) ? ids.filter((id) => id !== job.id) : [...ids, job.id],
                    )
                  }
                />
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <h2 className={cn(heading, "text-[23px]")}>No jobs match your search</h2>
              <p className="mt-2 max-w-[420px] text-[15px] leading-[1.6] text-ink/65">
                Try a different job title or city, or remove some filters.
              </p>
              <button
                type="button"
                onClick={clearEverything}
                className="mt-6 rounded-full border-2 border-ink px-6 py-2.5 text-[14px] font-semibold transition-colors hover:bg-ink hover:text-white"
              >
                Clear search and filters
              </button>
            </div>
          )}

          {pageCount > 1 && (
            <Pagination
              page={page}
              pageCount={pageCount}
              onChange={(next) => {
                setPage(next);
                showResults();
              }}
            />
          )}
        </section>
      </div>

      {/* TODO: open the chat */}
      <button
        type="button"
        aria-label="Open chat"
        onClick={() => toast.info("Chat isn't available yet.")}
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-lg transition-colors hover:bg-brand-deep"
      >
        <MessageSquare aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
      </button>
    </div>
  );
}
