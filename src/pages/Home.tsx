import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Database,
  GraduationCap,
  Handshake,
  Headset,
  Landmark,
  MapPin,
  MessageSquare,
  ReceiptText,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-6 lg:px-[100px]";
const heading = "font-display font-semibold tracking-[-0.02em]";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAereXXQcvi8ubThD5rsrzkI24ncksO5TT4L8fOahAL7L_1NygzEbNIufT1SKowTK8cmn5-20F02Ix5elAdfL2E199sIfr_V0IOfGpR7puWCdXvtu7ZDqwDCRCUFoAlAmXnpzIerAAIvR907xD-5vxOh6pR-GDXt2noLTBcFbQzILYQ0kQdEyBwbTR3unRAx9gY_h8eP70hSOtKkUSrr0vHp-Dm9KruK4qh9LZEm4u9SOaq6xcVXOyTmU-J58u-kMI";

const searchFields = [
  { id: "title", label: "Job title", placeholder: "e.g. Relationship manager", icon: Briefcase },
  { id: "skills", label: "Skills", placeholder: "e.g. Tally, NISM, Excel", icon: Sparkles },
  { id: "location", label: "Location", placeholder: "City or town", icon: MapPin },
] as const;

type SearchField = (typeof searchFields)[number]["id"];

const suggestions: { text: string; field: SearchField }[] = [
  { text: "Relationship manager", field: "title" },
  { text: "Tally", field: "skills" },
  { text: "Equity research", field: "title" },
  { text: "Jaipur", field: "location" },
];

const filters = [
  { id: "all", label: "All" },
  { id: "banking", label: "Banking" },
  { id: "broking", label: "Broking & wealth" },
  { id: "insurance", label: "Insurance" },
  { id: "accounts", label: "Accounts & tax" },
] as const;

type Filter = (typeof filters)[number]["id"];

type Job = {
  initials: string;
  title: string;
  company: string;
  category: Exclude<Filter, "all">;
  location: string;
  experience: string;
  ctc: string;
};

const jobs: Job[] = [
  {
    initials: "WM",
    title: "Relationship Manager, Wealth",
    company: "Wealth management firm • On site",
    category: "broking",
    location: "Jaipur",
    experience: "2–4 years",
    ctc: "₹4.5–6.5 LPA",
  },
  {
    initials: "SF",
    title: "Junior Equity Research Analyst",
    company: "Stockbroking firm • On site",
    category: "broking",
    location: "Mumbai",
    experience: "0–2 years",
    ctc: "₹3.6–5 LPA",
  },
  {
    initials: "NF",
    title: "Credit Officer, MSME Loans",
    company: "Non-banking finance company • Field role",
    category: "banking",
    location: "Bhilwara",
    experience: "1–3 years",
    ctc: "₹3–4.2 LPA",
  },
  {
    initials: "PS",
    title: "Branch Sales Executive",
    company: "Private sector bank • On site",
    category: "banking",
    location: "Udaipur",
    experience: "0–1 year",
    ctc: "₹2.4–3.2 LPA",
  },
  {
    initials: "GI",
    title: "Insurance Advisor, Health & Life",
    company: "General insurance company • Hybrid",
    category: "insurance",
    location: "Kota",
    experience: "0–2 years",
    ctc: "₹2.6–3.8 LPA",
  },
  {
    initials: "CA",
    title: "Accounts & GST Associate",
    company: "Chartered accountancy firm • On site",
    category: "accounts",
    location: "Jaipur",
    experience: "1–3 years",
    ctc: "₹2.8–4 LPA",
  },
];

const categories = [
  {
    icon: Landmark,
    title: "Banking & lending",
    description: "Branch banking, credit, loan processing, collections",
  },
  {
    icon: TrendingUp,
    title: "Stock broking & wealth",
    description: "Dealing, research, relationship management, mutual funds",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description: "Health, life and general insurance advisors, claims, underwriting",
  },
  {
    icon: ReceiptText,
    title: "Accounts & taxation",
    description: "Bookkeeping, GST and TDS filing, audit assistance",
  },
  {
    icon: Handshake,
    title: "Sales & business development",
    description: "Field sales, channel partners, inside sales",
  },
  {
    icon: Headset,
    title: "Customer support",
    description: "Contact centre, back office, client onboarding and KYC",
  },
  {
    icon: Database,
    title: "Data & operations",
    description: "MIS, reporting, data entry, process operations",
  },
  {
    icon: GraduationCap,
    title: "Training & education",
    description: "Trainers, counsellors, academic coordinators",
  },
];

const steps = [
  {
    title: "Create your profile",
    description:
      "Add your education, skills, certifications and the kind of role you want. It takes a few minutes and you only do it once.",
  },
  {
    title: "Discover opportunities",
    description:
      "Search by job title, skill or city. Every listing shows the CTC and experience it asks for, so you can shortlist quickly.",
  },
  {
    title: "Apply for jobs",
    description:
      "Apply with the profile you already built. Add a short note for the employer when a role needs one.",
  },
  {
    title: "Track applications",
    description:
      "See each application move from applied to viewed, shortlisted and interview, all in one list.",
  },
];

function JobSearch() {
  const [search, setSearch] = React.useState<Record<SearchField, string>>({
    title: "",
    skills: "",
    location: "",
  });

  const setField = (field: SearchField, value: string) =>
    setSearch((prev) => ({ ...prev, [field]: value }));

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    document.getElementById("featured")?.scrollIntoView();
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full rounded-[28px] border border-white/15 bg-midnight/60 p-4 shadow-dropdown backdrop-blur-md sm:p-5"
    >
      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
        {searchFields.map(({ id, label, placeholder, icon: Icon }) => (
          <label
            key={id}
            className="flex min-w-0 cursor-text items-center gap-3 rounded-2xl bg-white p-3 ring-2 ring-transparent transition-shadow focus-within:ring-gold"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice text-brand-icon">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold text-ink">{label}</span>
              <input
                type="text"
                value={search[id]}
                onChange={(event) => setField(id, event.target.value)}
                placeholder={placeholder}
                className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink/50"
              />
            </span>
          </label>
        ))}
        <button
          type="submit"
          className="flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-brand px-8 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:col-span-3 lg:col-span-1"
        >
          <Search className="h-5 w-5" strokeWidth={2} />
          Search jobs
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2.5 px-1">
        <span className="mr-1 text-[13px] text-white/70">Popular searches:</span>
        {suggestions.map(({ text, field }) => (
          <button
            key={text}
            type="button"
            onClick={() => setField(field, text)}
            className="rounded-full border border-white/20 px-3.5 py-1 text-[13px] font-medium text-white/85 transition-colors hover:border-gold-light hover:text-gold-light"
          >
            {text}
          </button>
        ))}
      </div>
    </form>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[720px] w-full items-center overflow-hidden bg-midnight">
      <img
        src={HERO_IMAGE}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/[0.92] via-midnight/[0.78] to-midnight/45" />
      <div className={cn(wrap, "relative z-10 flex flex-col justify-between gap-10 py-14")}>
        <div className="max-w-[700px]">
          <div className="mb-7 h-[3px] w-16 bg-gold" />
          <h1
            className={cn(
              heading,
              "mb-6 text-[44px] leading-[1.08] text-white sm:text-[56px] lg:text-[64px]",
            )}
          >
            Find work that fits
            <br />
            your skills.
          </h1>
          <p className="text-[17px] leading-[1.6] text-white/80">
            Search openings in banking, broking, insurance and accounts by role, skill or city.{" "}
            <br className="hidden sm:inline" />
            Build one profile, apply in a few taps, and see where every application stands.
          </p>
        </div>
        <JobSearch />
      </div>
    </section>
  );
}

function JobRow({ job }: { job: Job }) {
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="flex min-h-[92px] flex-col justify-between gap-4 py-4 lg:flex-row lg:items-center lg:px-5">
      <div className="flex items-center gap-4 lg:w-[40%]">
        <div
          className={cn(
            heading,
            "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[14px] bg-ice text-[18px] text-brand-deep",
          )}
        >
          {job.initials}
        </div>
        <div>
          <h3 className={cn(heading, "text-[20px] leading-snug")}>{job.title}</h3>
          <p className="text-[14px] text-ink/60">{job.company}</p>
        </div>
      </div>
      <div className="hidden h-10 w-px bg-ink/10 lg:block" />
      <dl className="grid grid-cols-3 gap-4 lg:w-[32%]">
        {[
          ["Location", job.location],
          ["Experience", job.experience],
          ["CTC", job.ctc],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[12px] text-ink/45">{label}</dt>
            <dd className="text-[14px] font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex shrink-0 items-center gap-4 lg:justify-end">
        <button
          type="button"
          aria-label={`Bookmark ${job.title}`}
          aria-pressed={saved}
          onClick={() => setSaved((prev) => !prev)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-brand hover:text-brand",
            saved ? "border-brand text-brand" : "border-ink/15 text-ink/60",
          )}
        >
          <Bookmark className={cn("h-[18px] w-[18px]", saved && "fill-current")} strokeWidth={1.75} />
        </button>
        <Link
          to="/find-jobs"
          className="whitespace-nowrap text-[14px] font-semibold transition-colors hover:text-brand"
        >
          View details
        </Link>
        <Link
          to="/find-jobs"
          className="rounded-full bg-brand px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          Apply
        </Link>
      </div>
    </div>
  );
}

function FeaturedOpenings() {
  const [filter, setFilter] = React.useState<Filter>("all");

  return (
    <section id="featured" className="w-full scroll-mt-16 bg-white py-20 lg:py-[112px]">
      <div className={wrap}>
        <h2 className={cn(heading, "mb-10 text-[40px] leading-[1.1] lg:text-[52px]")}>
          Featured openings
        </h2>

        <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 pb-6">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors",
                filter === id ? "bg-ink text-white" : "text-ink/65 hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Rows are hidden, not unmounted, so bookmarks survive filtering */}
        <ul className="border-b border-ink/10">
          {jobs.map((job) => (
            <li
              key={job.title}
              className={cn(
                "border-t border-ink/10 first:border-t-0",
                filter !== "all" && filter !== job.category && "hidden",
              )}
            >
              <JobRow job={job} />
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            to="/find-jobs"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-white"
          >
            Browse all jobs
            <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PopularCategories() {
  return (
    <section id="categories" className="w-full scroll-mt-16 bg-ice py-20 lg:py-[112px]">
      <div className={cn(wrap, "grid grid-cols-1 gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-4">
          <h2 className={cn(heading, "mb-5 text-[40px] leading-[1.1] lg:text-[48px]")}>
            Popular
            <br />
            categories
          </h2>
          <p className="text-[18px] leading-[1.6] text-ink/65">
            Start from the kind of work you know. Each category groups the roles employers hire for
            most often.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:col-span-8">
          {categories.map(({ icon: Icon, title, description }, index) => (
            <Link
              key={title}
              to="/find-jobs"
              className={cn(
                "group flex items-start justify-between gap-4 border-b border-ink/10 py-6",
                index === 0 && "border-t",
                index === 1 && "md:border-t",
              )}
            >
              <div className="flex items-start gap-4">
                <Icon className="h-8 w-8 shrink-0 text-brand-icon" strokeWidth={1.5} />
                <div>
                  <h3
                    className={cn(
                      heading,
                      "text-[21px] leading-normal transition-colors group-hover:text-brand",
                    )}
                  >
                    {title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-normal text-ink/60">{description}</p>
                </div>
              </div>
              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-ink/40 transition-colors group-hover:text-brand"
                strokeWidth={1.75}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full scroll-mt-16 bg-white py-20 lg:py-[112px]">
      <div className={wrap}>
        <div className="mb-14  justify-between gap-6 lg:flex-row ">
          <h2 className={cn(heading, "text-[40px] leading-[1.1] lg:text-[52px]")}>How it works</h2>
          <p className="w-full max-w-[500px] text-[18px] leading-[1.6] text-ink/65 pt-2">
            Four steps from your first visit to your first interview call.
          </p>
        </div>

        <ol className="mb-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, description }, index) => (
            <li key={title}>
              <div className="mb-6 flex items-center">
                <span
                  className={cn(
                    heading,
                    "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-[22px] text-gold-light",
                  )}
                >
                  {index + 1}
                </span>
                <span className="ml-4 hidden h-px flex-1 bg-gold lg:block" />
              </div>
              <h3 className={cn(heading, "mb-2.5 text-[22px] leading-normal")}>{title}</h3>
              <p className="text-[15px] leading-[1.6] text-ink/65">{description}</p>
            </li>
          ))}
        </ol>

        <div className="flex w-full flex-col justify-between gap-6 rounded-[28px] bg-ice p-8 lg:h-[150px] lg:flex-row lg:items-center lg:px-10 lg:py-0">
          <div>
            <h3 className={cn(heading, "text-[26px] leading-tight lg:text-[30px]")}>
              Your profile is the first step.
            </h3>
            <p className="mt-1 text-[16px] text-ink/65">
              Set it up once and use it for every application.
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex shrink-0 items-center justify-between gap-4 self-start rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep lg:self-auto"
          >
            Create your profile
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const { hash, key } = useLocation();

  // React Router doesn't scroll to "/#section" links by itself
  React.useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className="bg-white text-ink">
      <Hero />
      <FeaturedOpenings />
      <PopularCategories />
      <HowItWorks />
      <button
        type="button"
        aria-label="Open chat"
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-lg transition-colors hover:bg-brand-deep"
      >
        <MessageSquare className="h-6 w-6" strokeWidth={1.75} />
      </button>
    </div>
  );
}
