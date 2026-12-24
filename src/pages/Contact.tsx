import * as React from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { MobileField, TextField } from "@/components/auth/AuthFields";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-6 lg:px-[100px]";
const heading = "font-display font-semibold tracking-[-0.02em]";
const label = "mb-2 block text-[14px] font-semibold";
const field =
  "w-full rounded-xl border border-ink/15 bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-ink/40 focus:border-brand focus:ring-[3px] focus:ring-brand/10";
const detailLink = "mt-0.5 block text-[15px] font-semibold transition-colors hover:text-brand";

const roles = ["Job seeker", "Employer", "Someone else"];

const topics = [
  { value: "finding-a-job", label: "Finding a job" },
  { value: "my-application", label: "My application" },
  { value: "my-account", label: "My account" },
  { value: "hiring", label: "Hiring through SafeJobs360" },
  { value: "something-else", label: "Something else" },
];

const ADDRESS =
  "Ground Floor, Plot No. C 373, C Block, Vaishali Nagar, Jaipur, Rajasthan 302021";
const MAP_LINK = `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`;

const questions = [
  {
    question: "How do I apply for a job?",
    answer:
      "Open the job, choose Apply and check your details. Your saved profile fills in most of the form.",
  },
  {
    question: "Where can I see my applications?",
    answer:
      "Log in and open My Applications. Each one shows whether it was viewed, shortlisted or moved to interview.",
  },
  {
    question: "How do I update my resume?",
    answer:
      "Log in, open My Profile and upload the new file. It is used the next time you apply.",
  },
  {
    question: "I want to hire. Where do I start?",
    answer:
      "Choose Employer in the form above and tell us about the role. Our team will take it from there.",
  },
];

const MAX_MESSAGE = 2000;

function TitleBand() {
  return (
    <section className="flex min-h-[300px] w-full items-center bg-midnight py-14">
      <div
        className={cn(wrap, "flex flex-col justify-between gap-8 lg:flex-row lg:items-end")}
      >
        <div>
          <div className="mb-5 h-[3px] w-14 bg-gold" />
          <h1 className={cn(heading, "text-[42px] leading-[1.08] text-white md:text-[56px]")}>
            Talk to our team
          </h1>
        </div>
        <p className="max-w-[460px] text-[18px] leading-[1.55] text-white/80">
          Ask about a job, your application or hiring through SafeJobs360. Write to us here, or
          call or email us directly.
        </p>
      </div>
    </section>
  );
}

function ContactForm() {
  const [message, setMessage] = React.useState("");

  // TODO: send the message through the API, then clear the form
  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!message.trim()) {
      toast.error("Please write a message first.");
      return;
    }
    toast.info("Sending messages isn't available yet. Please email or call us for now.");
  };

  return (
    <form onSubmit={onSubmit} className="w-full min-w-0 flex-1">
      <h2 className={cn(heading, "text-[32px] leading-[1.2] sm:text-[36px]")}>
        Send us a message
      </h2>

      <div className="mt-7 space-y-5">
        <fieldset>
          <legend className={label}>I am a</legend>
          <div className="flex flex-wrap gap-3">
            {roles.map((role, index) => (
              <label key={role} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value={role}
                  defaultChecked={index === 0}
                  className="peer sr-only"
                />
                <span className="flex h-11 items-center rounded-full border border-ink/20 bg-white px-5 text-[14px] font-semibold transition-colors hover:border-ink/40 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2">
                  {role}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <TextField
          id="full-name"
          label="Full name"
          placeholder="Your full name"
          autoComplete="name"
          pattern=".*\S.*"
          title="Enter your name"
          required
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
          <TextField
            id="email"
            label="Email address"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            required
          />
          <div className="relative">
            <MobileField
              id="mobile"
              label="Mobile number"
              placeholder="10-digit number"
              autoComplete="tel-national"
              pattern="\s*[6-9](\s*\d){9}\s*"
              title="Enter a 10-digit mobile number"
              aria-describedby="mobile-optional"
            />
            <span id="mobile-optional" className="absolute right-0 top-0.5 text-[12px] text-ink/60">
              Optional
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="topic" className={label}>
            What is it about?
          </label>
          <div className="relative">
            <select
              id="topic"
              name="topic"
              defaultValue=""
              required
              className={cn(field, "h-12 cursor-pointer appearance-none pr-10")}
            >
              <option value="" disabled>
                Choose a topic
              </option>
              {topics.map((topic) => (
                <option key={topic.value} value={topic.value}>
                  {topic.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/50"
              strokeWidth={1.75}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={label}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={MAX_MESSAGE}
            placeholder="Tell us what you need help with. For an application, include the job title."
            required
            className={cn(field, "block h-[180px] resize-none py-4 leading-relaxed")}
          />
          <p className="mt-1.5 text-right text-[12px] text-ink/60">
            {message.length.toLocaleString("en-IN")} / {MAX_MESSAGE.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
          <p className="text-[13px] text-ink/60">
            We use these details only to answer your message.
          </p>
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep sm:self-auto"
          >
            Send message
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
              <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}

function Detail({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4 py-[18px] last:pb-0">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-icon">
        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <h3 className="text-[13px] text-ink/60">{title}</h3>
        {children}
      </div>
    </li>
  );
}

function ContactDetails() {
  return (
    <aside className="w-full shrink-0 rounded-[28px] bg-ice p-6 sm:p-8 lg:w-[330px] xl:w-[400px]">
      <h2 className={cn(heading, "mb-2 text-[24px] leading-[1.25]")}>Contact details</h2>
      <ul className="divide-y divide-ink/10">
        <Detail icon={Mail} title="Email">
          <a href="mailto:info@safefintech.in" className={detailLink}>
            info@safefintech.in
          </a>
        </Detail>
        <Detail icon={Phone} title="Phone">
          <a href="tel:+919251667818" className={detailLink}>
            +91 92516 67818
          </a>
          <a href="tel:+919057090999" className={detailLink}>
            +91 90570 90999
          </a>
        </Detail>
        <Detail icon={Globe} title="Website">
          <a
            href="https://safefintech.in"
            target="_blank"
            rel="noopener noreferrer"
            className={detailLink}
          >
            safefintech.in
          </a>
        </Detail>
        <Detail icon={MapPin} title="Office">
          <p className="mt-0.5 text-[15px] font-semibold leading-[1.45]">{ADDRESS}</p>
          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-[14px] font-semibold text-brand hover:underline"
          >
            Open in Google Maps
          </a>
        </Detail>
        {/* TODO: replace with the real days and times */}
        <Detail icon={Clock} title="Office hours">
          <p className="mt-1.5 inline-block rounded-[10px] border border-ink/10 bg-ivory px-3 py-1.5 text-[13px]">
            Timings will be added soon
          </p>
        </Detail>
      </ul>
    </aside>
  );
}

function QuickAnswers() {
  return (
    <section className="w-full bg-ice py-20 lg:py-[112px]">
      <div className={cn(wrap, "grid grid-cols-1 gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-4">
          <h2 className={cn(heading, "text-[40px] leading-[1.1] lg:text-[48px]")}>
            Quick answers
          </h2>
          <p className="mt-4 text-[18px] leading-[1.5] text-ink/65">
            You may not need to write to us at all.
          </p>
        </div>
        <Accordion
          type="multiple"
          defaultValue={[questions[0].question]}
          className="border-t border-ink/10 lg:col-span-8"
        >
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question} className="border-ink/10">
              <AccordionTrigger
                className={cn(
                  heading,
                  "gap-4 py-6 data-[state=open]:pb-3 text-[21px] leading-[1.3] [&>svg]:h-[22px] [&>svg]:w-[22px] [&>svg]:text-ink",
                )}
              >
                {question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 leading-[1.6] text-ink/65">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

// The header and footer come from PublicLayout
export function Contact() {
  // Start at the top when opened from a link further down another page, e.g. the footer
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white text-ink">
      <TitleBand />
      <div
        className={cn(
          wrap,
          "flex flex-col items-start gap-14 pb-20 pt-14 lg:flex-row lg:gap-10 lg:pb-[112px] lg:pt-20 xl:gap-16",
        )}
      >
        <ContactForm />
        <ContactDetails />
      </div>
      <QuickAnswers />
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
