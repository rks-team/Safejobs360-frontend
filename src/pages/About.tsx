import * as React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ChevronRight,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { toast } from "sonner";
import { SafeLogo } from "@/components/layout/Header";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-6 lg:px-[100px]";
const heading = "font-display font-semibold tracking-[-0.02em]";

// The slices are equal: the ring names what SAFE does, it does not show shares
const services = [
  { name: "Financial education", value: 1, slice: "fill-ink/25", dot: "bg-ink/25" },
  { name: "Jobs in every field", value: 1, slice: "fill-brand", dot: "bg-brand" },
  { name: "Hiring for employers", value: 1, slice: "fill-gold", dot: "bg-gold" },
];

const companyDetails = [
  {
    icon: Building2,
    title: "SAFE",
    detail: "Sodhani Academy of Fintech Enablers Ltd.",
    href: "https://safefintech.in",
  },
  {
    icon: MapPin,
    title: "Our office",
    detail: "Vaishali Nagar, Jaipur",
    href: `https://maps.google.com/?q=${encodeURIComponent(
      "Ground Floor, Plot No. C 373, C Block, Vaishali Nagar, Jaipur, Rajasthan 302021",
    )}`,
  },
  {
    icon: Mail,
    title: "Write to our team",
    detail: "info@safefintech.in",
    href: "mailto:info@safefintech.in",
  },
];

// `top` lines each point up with its row in the card (desktop only)
const companyPoints = [
  {
    title: "What we do",
    description: "We teach finance, list jobs and help employers hire.",
    side: "left",
    top: "xl:top-[157px]",
  },
  {
    title: "Open to every field",
    description: "SafeJobs360 is our careers platform, for all kinds of work.",
    side: "right",
    top: "xl:top-[157px]",
  },
  {
    title: "Who we are",
    description: "SAFE, a financial education company.",
    side: "left",
    top: "xl:top-[286px]",
  },
  {
    title: "Where to find us",
    description: "Our office is in Jaipur, Rajasthan.",
    side: "right",
    top: "xl:top-[354px]",
  },
  {
    title: "How to reach us",
    description: "Ask about a job, or about hiring.",
    side: "left",
    top: "xl:top-[422px]",
  },
];

// The company tree: each SAFE service, and the people it is for
const companyTree = [
  {
    icon: GraduationCap,
    title: "SAFE courses",
    detail: "Financial education",
    people: [
      { icon: BookOpen, title: "Learners", detail: "Study finance, then look for work" },
    ],
  },
  {
    icon: Briefcase,
    title: "SafeJobs360",
    detail: "The careers platform",
    people: [
      { icon: Search, title: "Job seekers", detail: "Search, apply and follow" },
      { icon: Building2, title: "Employers", detail: "Tell us the role to fill" },
    ],
  },
];

const statements = [
  {
    title: "Our vision",
    text: "To reimagine the future of education by blending cutting-edge technology with immersive, real-world experiences.",
  },
  {
    title: "Our mission",
    text: "To build a globally eminent institution that continuously challenges traditional pedagogy to deliver unparalleled human growth.",
  },
];

const leaders = [
  { initials: "RS", name: "Rajesh Kumar Sodhani", role: "Managing Director & Founder" },
  { initials: "PS", name: "Priya Sodhani", role: "Non-Executive Director & Chairperson" },
  { initials: "PM", name: "Dr. Prashant Madan", role: "Chief Operating Officer" },
  { initials: "DM", name: "Deepti Maheshwari", role: "Chief Financial Officer" },
  { initials: "AT", name: "Ankit Tinker", role: "Chief Technical Officer" },
];

const careerSteps = [
  {
    title: "Fresher",
    text: "Get your first job",
    style: "h-[20%] bg-ice-line",
  },
  {
    title: "Experienced",
    text: "Build your skills",
    style: "h-[40%] bg-brand text-white",
  },
  {
    title: "Team lead",
    text: "Guide other people",
    style: "h-[60%] bg-brand-deep text-white",
  },
  {
    title: "Manager",
    text: "Run the whole team",
    style: "h-[80%] bg-ink text-white",
  },
];

// Below the text on small screens, on the right half on large ones
function CareerSteps() {
  return (
    <ol
      aria-label="Steps in a career"
      className="mt-4 grid min-h-[200px] flex-1 grid-cols-4 grid-rows-1 items-end lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-1/2"
    >
      {careerSteps.map(({ title, text, style }, index) => (
        <li
          key={title}
          className={cn(
            "relative px-2 pt-3 md:px-4 xl:px-5 xl:pt-4",
            style,
          )}
        >
          {index === careerSteps.length - 1 && (
            <svg
              aria-hidden="true"
              viewBox="0 0 56 56"
              className="absolute bottom-full left-2 h-8 w-8 md:left-4 lg:h-10 lg:w-10 xl:left-5"
            >
              <path d="M8 4v52" className="stroke-ink" strokeWidth="4" strokeLinecap="round" />
              <path d="M10 6h36l-9 12 9 12H10z" className="fill-gold" />
            </svg>
          )}
          <p className={cn(heading, "text-[13px] leading-tight md:text-[17px] lg:text-[16px] xl:text-[20px] min-[1400px]:text-[22px]")}>
            {title}
          </p>
          <p className="mt-1 hidden text-[13px] leading-snug lg:block min-[1400px]:text-[14px]">{text}</p>
        </li>
      ))}
    </ol>
  );
}

// Fills the screen below the 4rem header, so the next section starts on scrolling
function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col overflow-hidden bg-ice lg:justify-center">
      <div className={cn(wrap, "pt-10 sm:pt-14 lg:py-10")}>
        <div className="max-w-[600px] lg:w-1/2 lg:pr-10">
          <h1
            className={cn(
              heading,
              "text-balance text-[36px] leading-[1.1] sm:text-[52px] lg:text-[42px] xl:text-[56px]",
            )}
          >
            Every career starts with one step.
          </h1>
          <p className="mt-4 text-ink text-[16px] leading-[1.6] text-ink/70 sm:text-[17px] lg:text-[16px] xl:mt-5 xl:text-[18px]">
            SafeJobs360 is a job portal for every field. You see the role, the location and the pay
            before you apply, and you can track all your applications in one place.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/find-jobs"
              className="inline-flex items-center gap-4 rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Find jobs
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
                <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              </span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center rounded-full border-2 border-ink px-6 py-3 text-[15px] font-semibold transition-colors hover:bg-brand hover:text-white"
            >
              Create your profile
            </Link>
          </div>
        </div>
      </div>
      <CareerSteps />
    </section>
  );
}

function CompanyCard() {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-[28px] bg-white shadow-card-hover xl:h-[460px]">
      <div className="flex h-[62px] items-center justify-between px-5 sm:px-7">
        <h3 className={cn(heading, "text-[22px] sm:text-[24px]")}>What SAFE does</h3>
        <p className="text-[12px] text-ink/60">Our company</p>
      </div>

      <div className="mx-5 flex h-[190px] items-center gap-5 border-t border-ink/10 sm:mx-7 sm:gap-8">
        <div aria-hidden="true" className="h-[124px] w-[124px] shrink-0 sm:h-[158px] sm:w-[158px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <Pie
                data={services}
                dataKey="value"
                nameKey="name"
                innerRadius="64%"
                outerRadius="96%"
                startAngle={90}
                endAngle={-270}
                stroke="white"
                strokeWidth={3}
                isAnimationActive={false}
                rootTabIndex={-1}
                className="pointer-events-none"
              >
                {services.map(({ name, slice }) => (
                  <Cell key={name} className={slice} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="space-y-4">
          {services.map(({ name, dot }) => (
            <li
              key={name}
              className="flex items-center gap-3 text-[14px] font-medium leading-tight sm:text-[15px]"
            >
              <span className={cn("h-3 w-3 shrink-0 rounded-full", dot)} />
              {name}
            </li>
          ))}
        </ul>
      </div>

      {companyDetails.map(({ icon: Icon, title, detail, href }) => (
        <a
          key={title}
          href={href}
          {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
          className="group mx-5 flex h-[68px] items-center gap-4 border-t border-ink/10 sm:mx-7"
        >
          <Icon
            aria-hidden="true"
            className="h-6 w-6 shrink-0 text-brand-icon"
            strokeWidth={1.75}
          />
          <span className="min-w-0 grow">
            <span className="block text-[15px] font-semibold leading-snug transition-colors group-hover:text-brand">
              {title}
            </span>
            <span className="block text-[13px] leading-snug text-ink/60">{detail}</span>
          </span>
          <ChevronRight
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-ink/50 transition-colors group-hover:text-brand"
            strokeWidth={1.75}
          />
        </a>
      ))}
    </div>
  );
}

function CompanyOverview() {
  return (
    // The top padding is the gap after the hero. On wide screens the heading and card fit in one screen
    <section className="w-full border-b border-ice-line bg-ice pb-16 pt-20 md:pt-24 xl:pt-[116px]">
      <div className={wrap}>
        <div className="mb-10 text-center xl:mb-3.5">
          <h2 className={cn(heading, "text-[40px] leading-[1.1] xl:text-[42px]")}>
            About our company
          </h2>
          <p className="mt-2 text-[17px] leading-[1.6] text-ink/65 xl:mt-0 xl:text-[16px]">
            We teach finance, and we help people find work.
          </p>
        </div>

        <div className="relative">
          <CompanyCard />

          {/* Below the card on small screens, joined to it by lines on wide ones */}
          <ul className="mx-auto mt-10 grid max-w-[420px] gap-6 md:max-w-none md:grid-cols-2 lg:grid-cols-3 xl:mt-0 xl:block">
            {companyPoints.map(({ title, description, side, top }) => (
              <li
                key={title}
                className={cn(
                  "xl:absolute xl:flex xl:w-[calc(50%-192px)] xl:-translate-y-1/2 xl:items-center xl:gap-4",
                  top,
                  side === "left" ? "xl:left-0 xl:text-right" : "xl:right-0 xl:flex-row-reverse",
                )}
              >
                <div className="xl:grow">
                  <h3 className={cn(heading, "text-[21px] leading-[1.15]")}>{title}</h3>
                  <p
                    className={cn(
                      "mt-1 text-balance text-[15px] leading-[1.5] text-ink/70 xl:max-w-[290px] xl:text-[14px]",
                      side === "left" && "xl:ml-auto",
                    )}
                  >
                    {description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none hidden h-0.5 w-16 shrink-0 items-center bg-brand xl:flex min-[1360px]:w-[86px]",
                    side === "left" && "justify-end",
                  )}
                >
                  <span className="h-3 w-3 rounded-full bg-brand" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// The gold lines of the tree. Small screens: down the left side of an indented list.
// Large screens: down from the parent card, across, then down to each child card
const branches =
  "relative ml-5 lg:-mx-1.5 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:pt-7 lg:before:absolute lg:before:left-[calc(50%-1.5px)] lg:before:top-0 lg:before:h-7 lg:before:w-[3px] lg:before:bg-gold";
const branch = cn(
  "relative pl-5 pt-3 lg:px-1.5 lg:pt-7",
  "before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-gold last:before:h-[59px]",
  "after:absolute after:left-0 after:top-[56px] after:h-[3px] after:w-5 after:bg-gold",
  "lg:before:h-[3px] lg:before:w-auto lg:last:before:h-[3px] lg:only:before:hidden",
  "lg:first:before:left-[calc(50%-1.5px)] lg:first:before:right-0 lg:last:before:left-0 lg:last:before:right-[calc(50%-1.5px)]",
  "lg:after:left-[calc(50%-1.5px)] lg:after:top-0 lg:after:h-7 lg:after:w-[3px]",
);

function TreeCard({
  icon: Icon,
  title,
  detail,
  className,
}: {
  icon: LucideIcon;
  title: string;
  detail: string;
  className: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[92px] items-center gap-4 rounded-2xl px-5 py-3 lg:mx-auto lg:max-w-[340px] xl:min-h-[84px] xl:px-6",
        className,
      )}
    >
      <Icon aria-hidden="true" className="h-7 w-7 shrink-0" strokeWidth={1.75} />
      <div>
        <p className={cn(heading, "text-[20px] leading-tight")}>{title}</p>
        <p className="mt-1 text-balance text-[14px] leading-snug opacity-90">{detail}</p>
      </div>
    </div>
  );
}

function Company() {
  return (
    // On wide screens the content is about 450px tall, and the padding fills the rest of a laptop screen
    <section className="w-full bg-ivory py-16 xl:py-[clamp(2rem,calc(50svh-257px),6rem)]">
      <div className={wrap}>
        <div className=" justify-between gap-3 lg:flex-row lg:items-end lg:gap-10">
          <h2 className={cn(heading, "text-balance text-[38px] leading-[1.08] lg:text-[34px] xl:text-[46px]")}>
            How the company is built
          </h2>
          <p className="text-balance text-[17px] leading-[1.6] text-ink/70 lg:text-[16px] xl:text-[17px]">
            One company, two services, three groups of people.
          </p>
        </div>

        <div className="mt-9 max-w-[560px] lg:max-w-none">
          <div className="flex min-h-[84px] items-center gap-4 rounded-2xl bg-ink px-5 py-3 text-white lg:mx-auto lg:max-w-[400px] xl:px-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
              <SafeLogo className="h-8" />
            </span>
            <div>
              <p className={cn(heading, "text-[22px] leading-tight")}>SAFE</p>
              <p className="mt-0.5 text-[13px] leading-snug text-white/80">
                Sodhani Academy of Fintech Enablers Ltd.
              </p>
            </div>
          </div>
          <ul className={branches}>
            {companyTree.map(({ people, ...service }) => (
              <li key={service.title} className={branch}>
                <TreeCard {...service} className="bg-brand text-white" />
                <ul className={branches}>
                  {people.map((person) => (
                    <li key={person.title} className={branch}>
                      <TreeCard {...person} className="bg-white" />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function VisionAndMission() {
  return (
    <section className="w-full bg-brand-deep py-16 text-white lg:py-20">
      <div className={cn(wrap, "grid gap-12 md:grid-cols-2 md:gap-0")}>
        {statements.map(({ title, text }) => (
          <div
            key={title}
            className="md:first:pr-10 md:last:border-l md:last:border-white/25 md:last:pl-10 lg:first:pr-14 lg:last:pl-14"
          >
            <h2 className="text-[16px] font-semibold text-gold-light">{title}</h2>
            <p
              className={cn(
                heading,
                "mt-4 text-balance text-[24px] leading-[1.3] lg:text-[26px] xl:text-[30px]",
              )}
            >
              {/* Keeps "cutting-edge" and "real-world" on one line */}
              {text.split(/(\w+-\w+)/).map((part, index) =>
                index % 2 ? (
                  <span key={part} className="whitespace-nowrap">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// function Leadership() {
//  return (
// //     <section className="w-full bg-white py-20 lg:py-[112px]">
// //       <div className={wrap}>
// //         <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
// //           <div className="lg:col-span-4">
// //             <h2 className={cn(heading, "mb-5 text-[40px] leading-[1.1] lg:text-[48px]")}>
// //               Who leads SAFE
// //             </h2>
// //             <p className="text-[18px] leading-[1.6] text-ink/65">
// //               The people responsible for the company that runs SafeJobs360.
// //             </p>
// //           </div>
// //           <ul className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-8">
// //             {leaders.map(({ initials, name, role }) => (
// //               <li
// //                 key={name}
// //                 className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
// //               >
// //                 <div className="flex items-center gap-4">
// //                   <span
// //                     aria-hidden="true"
// //                     className={cn(
// //                       heading,
// //                       "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[14px] bg-ice text-[18px] text-brand-deep",
// //                     )}
// //                   >
// //                     {initials}
// //                   </span>
// //                   <h3 className={cn(heading, "text-[20px] leading-snug")}>{name}</h3>
// //                 </div>
// //                 <p className="text-[15px] text-ink/60 sm:text-right">{role}</p>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>

// //         <div className="mt-20 flex w-full flex-col justify-between gap-6 rounded-[28px] bg-ice p-8 lg:min-h-[150px] lg:flex-row lg:items-center lg:px-10">
// //           <div>
// //             <h2 className={cn(heading, "text-[26px] leading-tight lg:text-[30px]")}>
// //               Ready to look for a role?
// //             </h2>
// //             <p className="mt-1 text-[16px] text-ink/65">
// //               Browse the openings, or ask us a question first.
// //             </p>
// //           </div>
// //           <div className="flex shrink-0 flex-wrap items-center gap-4">
// //             <Link
// //               to="/contact"
// //               className="inline-flex items-center justify-center rounded-full border-2 border-ink px-6 py-3 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-white"
// //             >
// //               Contact us
// //             </Link>
// //             <Link
// //               to="/find-jobs"
// //               className="inline-flex items-center justify-between gap-4 rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
// //             >
// //               Find jobs
// //               <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
// //                 <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
// //               </span>
// //             </Link>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
//  );
// }

// The header and footer come from PublicLayout
export function About() {
  // Start at the top when opened from a link further down another page, e.g. the footer
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white text-ink">
      <Hero />
      <CompanyOverview />
      <Company />
      <VisionAndMission />
      {/* <Leadership /> */}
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
