import * as React from "react";
import { Camera, Check, FileText, MapPin, Pencil, Upload, X } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { AUTH } from "@/lib/url";

/* ---------- Shared styles ---------- */

const heading = "font-display font-semibold tracking-[-0.02em] text-ink";
const label = "mb-2 block text-[14px] font-semibold text-ink";
const field =
  "min-h-[48px] w-full rounded-[12px] border border-ink/20 bg-white px-4 text-[15px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const outlineButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-white text-[14px] font-semibold text-ink transition-colors hover:bg-ice disabled:pointer-events-none disabled:opacity-50";
const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand text-[14px] font-semibold text-white transition-colors hover:bg-brand-hover disabled:pointer-events-none disabled:opacity-50";
const textButton = "text-[14px] font-semibold text-brand hover:underline";

/* ---------- Sample data (replace with API data) ---------- */

type Education = { id: number; degree: string; school: string; year: string };

type Experience = {
  id: number;
  role: string;
  company: string;
  start: string; // YYYY-MM
  end: string | null; // null while still working there
  highlights: string[];
};

type Resume = {
  name: string;
  size: number; // bytes
  uploadedOn: string; // YYYY-MM-DD
  url: string | null;
};

type Profile = {
  photo: string;
  name: string;
  dob: string; // YYYY-MM-DD
  email: string;
  mobile: string;
  location: string;
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  resume: Resume;
};

const headline = "Relationship Executive, Retail Banking";
const profileCompletion = 80;

const initialProfile: Profile = {
  photo:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBB_HMCViUyw1Vo2UUgvI4sY09MoxEVhmICPuNOkwV3z74xoAIA79-f2AZ9LjR9HwvOv8yvE9RZaZje10G5UGeb-fKISzLCRCOGbInBUpNVdr2AAlqap1lJYdxkL6nyaSlHw_aFuOx7t99PwhQU7IwX5HVxPqOgAkadwd1BaKaWoJGrHoANgzw6tMTgI2_Om3HRLtg8-iHLkEeZAjHppSvPKPDj9ob5vw6gZNszBCHgPGVcc9m--JCiGZ-S4B6SLHE",
  name: "Rahul Mehta",
  dob: "2000-03-14",
  email: "rahul.mehta@example.com",
  mobile: "98765 43210",
  location: "Jaipur, Rajasthan",
  summary:
    "Relationship executive with three years in retail banking at a small finance bank. I look after 220 savings and current account customers, cross-sell mutual funds and insurance, and hold NISM Series V-A certification. Looking for a wealth or priority banking role in Jaipur.",
  education: [
    { id: 1, degree: "MBA, Finance", school: "University of Rajasthan, Jaipur", year: "2023" },
    { id: 2, degree: "B.Com, Accounting", school: "St. Wilfred's College, Jaipur", year: "2021" },
  ],
  experience: [
    {
      id: 1,
      role: "Relationship Executive",
      company: "Navkiran Small Finance Bank, Jaipur",
      start: "2023-07",
      end: null,
      highlights: [
        "Manage 220 savings and current account customers.",
        "Open about 35 new accounts a month through branch and field visits.",
        "Complete KYC and explain mutual fund and insurance options.",
      ],
    },
    {
      id: 2,
      role: "Accounts Intern",
      company: "Marudhara Capital Finance, Jaipur",
      start: "2023-01",
      end: "2023-06",
      highlights: [
        "Checked loan files and income documents before sanction.",
        "Updated daily collection entries in Tally and Excel.",
      ],
    },
  ],
  skills: [
    "Retail banking",
    "Mutual funds",
    "NISM V-A",
    "KYC",
    "Cross-selling",
    "Tally",
    "MS Excel",
  ],
  resume: {
    name: "Rahul_Mehta_Resume.pdf",
    size: 248 * 1024,
    uploadedOn: "2026-08-12",
    url: null,
  },
};

/* ---------- Helpers ---------- */

const MAX_SUMMARY = 600;
const MAX_SKILLS = 15;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

// "2023-07" -> "Jul 2023", "2026-08-12" -> "12 Aug 2026"
const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: value.length > 7 ? "numeric" : undefined,
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? "" : "s"}`;

// A finished job counts its last month; the current month is still in progress
function formatDuration(start: string, end: string | null) {
  const toMonths = (value: string) => {
    const [year, month] = value.split("-").map(Number);
    return year * 12 + month;
  };
  const now = new Date();
  const total = end
    ? toMonths(end) - toMonths(start) + 1
    : now.getFullYear() * 12 + now.getMonth() + 1 - toMonths(start);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [years > 0 && plural(years, "year"), months > 0 && plural(months, "month")];
  return parts.filter(Boolean).join(" ") || "Less than a month";
}

// Replaces the entry with the same id, or adds it
const upsert = <T extends { id: number }>(list: T[], entry: T) =>
  list.some(({ id }) => id === entry.id)
    ? list.map((item) => (item.id === entry.id ? entry : item))
    : [...list, entry];

/* ---------- Small components ---------- */

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={title} className="flex flex-col gap-6 py-9 xl:flex-row xl:gap-10">
      <div className="shrink-0 xl:w-[200px]">
        <h3 className={cn(heading, "text-[21px] leading-snug")}>{title}</h3>
        <p className="mt-1.5 text-[14px] text-ink/65">{hint}</p>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </section>
  );
}

function Field({
  id,
  label: text,
  className,
  ...props
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <input id={id} name={id} className={field} {...props} />
    </div>
  );
}

function EditButton({ name, onClick }: { name: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={`Edit ${name}`}
      onClick={onClick}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:bg-ice"
    >
      <Pencil aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
}

// Hidden file input plus a function that opens it
function useFilePicker(accept: string, onPick: (file: File) => void) {
  const ref = React.useRef<HTMLInputElement>(null);
  const input = (
    <input
      ref={ref}
      type="file"
      accept={accept}
      hidden
      onChange={(event) => {
        const file = event.target.files?.[0];
        event.target.value = ""; // lets the same file be picked again
        if (file) onPick(file);
      }}
    />
  );
  return { input, open: () => ref.current?.click() };
}

/* ---------- Add / edit dialogs ---------- */

function EntryDialog({
  title,
  description,
  onClose,
  onSubmit,
  onDelete,
  children,
}: {
  title: string;
  description: string;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  onDelete?: () => void;
  children: React.ReactNode;
}) {
  // The button that opened the dialog, so focus can go back to it on close
  const [opener] = React.useState(() => document.activeElement as HTMLElement | null);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          opener?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(new FormData(event.currentTarget));
          }}
        >
          {children}
          <div className="flex flex-wrap items-center justify-end gap-3">
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="mr-auto text-[14px] font-semibold text-destructive hover:underline"
              >
                Delete
              </button>
            )}
            <button type="button" onClick={onClose} className={cn(outlineButton, "h-11 px-5")}>
              Cancel
            </button>
            <button type="submit" className={cn(primaryButton, "h-11 px-6")}>
              Done
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type EntryDialogProps<T> = {
  entry?: T;
  onClose: () => void;
  onSave: (entry: T) => void;
  onDelete: (id: number) => void;
};

const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

function EducationDialog({ entry, onClose, onSave, onDelete }: EntryDialogProps<Education>) {
  return (
    <EntryDialog
      title={entry ? "Edit education" : "Add education"}
      description="Add your degree, college and passing year."
      onClose={onClose}
      onDelete={entry && (() => onDelete(entry.id))}
      onSubmit={(data) =>
        onSave({
          id: entry?.id ?? Date.now(),
          degree: text(data, "degree"),
          school: text(data, "school"),
          year: text(data, "year"),
        })
      }
    >
      <Field
        id="degree"
        label="Degree and subject"
        placeholder="e.g. MBA, Finance"
        defaultValue={entry?.degree}
        pattern=".*\S.*"
        required
      />
      <Field
        id="school"
        label="College or school"
        placeholder="e.g. University of Rajasthan, Jaipur"
        defaultValue={entry?.school}
        pattern=".*\S.*"
        required
      />
      <Field
        id="year"
        label="Passing year"
        type="number"
        min={1960}
        max={new Date().getFullYear() + 6}
        placeholder="e.g. 2023"
        defaultValue={entry?.year}
        required
      />
    </EntryDialog>
  );
}

function ExperienceDialog({ entry, onClose, onSave, onDelete }: EntryDialogProps<Experience>) {
  const [current, setCurrent] = React.useState(entry ? entry.end === null : false);
  const [error, setError] = React.useState("");

  return (
    <EntryDialog
      title={entry ? "Edit experience" : "Add experience"}
      description="Add your job title, company and what you did there."
      onClose={onClose}
      onDelete={entry && (() => onDelete(entry.id))}
      onSubmit={(data) => {
        const start = text(data, "start");
        const end = current ? null : text(data, "end");
        if (end && end < start) {
          setError("End month can't be before the start month.");
          return;
        }
        onSave({
          id: entry?.id ?? Date.now(),
          role: text(data, "role"),
          company: text(data, "company"),
          start,
          end,
          highlights: text(data, "highlights")
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean),
        });
      }}
    >
      <Field
        id="role"
        label="Job title"
        placeholder="e.g. Relationship Executive"
        defaultValue={entry?.role}
        pattern=".*\S.*"
        required
      />
      <Field
        id="company"
        label="Company and city"
        placeholder="e.g. Navkiran Small Finance Bank, Jaipur"
        defaultValue={entry?.company}
        pattern=".*\S.*"
        required
      />
      <div>
        {/* Browsers without a month picker show a text box, so the format is given too */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="start"
            label="Start month"
            type="month"
            placeholder="YYYY-MM"
            pattern="\d{4}-(0[1-9]|1[0-2])"
            defaultValue={entry?.start}
            required
          />
          <Field
            id="end"
            label="End month"
            type="month"
            placeholder="YYYY-MM"
            pattern="\d{4}-(0[1-9]|1[0-2])"
            defaultValue={entry?.end ?? ""}
            disabled={current}
            required={!current}
          />
        </div>
        <label className="mt-3 flex items-center gap-2.5 text-[14px] text-ink">
          <input
            type="checkbox"
            checked={current}
            onChange={(event) => {
              setCurrent(event.target.checked);
              setError("");
            }}
            className="h-4 w-4 accent-brand"
          />
          I currently work here
        </label>
        {error && (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="highlights" className={label}>
          What you did (one point per line)
        </label>
        <textarea
          id="highlights"
          name="highlights"
          rows={4}
          defaultValue={entry?.highlights.join("\n")}
          className={cn(field, "resize-none py-3 leading-relaxed")}
        />
      </div>
    </EntryDialog>
  );
}

/* ---------- Page ---------- */

type Editing =
  | { type: "education"; entry?: Education }
  | { type: "experience"; entry?: Experience }
  | null;

// The sidebar, top bar and footer line come from UserLayout
export function MyProfile() {
  const [saved, setSaved] = React.useState(initialProfile);
  const [draft, setDraft] = React.useState(initialProfile);
  const [editing, setEditing] = React.useState<Editing>(null);
  const [newSkill, setNewSkill] = React.useState("");

  React.useEffect(()=>{
    const getProfile = async ()=>{
      try{
      const response = await api.get(AUTH.me);
      const{fullName,email,mobile,location}= response.data.user;
      const details = {name:fullName,email,mobile,location};
      setSaved((current)=>({...current,...details}));
      setDraft((current)=>({...current,...details}));
      }catch(error){
        toast.error("Could not load you profile.Please log in again.")
      }
    };
    getProfile();
  },[]);

  const hasChanges = JSON.stringify(draft) !== JSON.stringify(saved);
  const update = (changes: Partial<Profile>) =>
    setDraft((current) => ({ ...current, ...changes }));

  const bind = (name: "name" | "dob" | "email" | "mobile" | "location") => ({
    value: draft[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      update({ [name]: event.target.value }),
  });

  const photoPicker = useFilePicker("image/png,image/jpeg,image/webp", (file) => {
    if (!file.type.startsWith("image/")) return void toast.error("Choose an image file.");
    if (file.size > MAX_FILE_SIZE) return void toast.error("Photo must be 5 MB or smaller.");
    update({ photo: URL.createObjectURL(file) });
  });

  const resumePicker = useFilePicker(".pdf,.doc,.docx", (file) => {
    if (!/\.(pdf|docx?)$/i.test(file.name)) {
      return void toast.error("Resume must be a PDF, DOC or DOCX file.");
    }
    if (file.size > MAX_FILE_SIZE) return void toast.error("Resume must be 5 MB or smaller.");
    update({
      resume: {
        name: file.name,
        size: file.size,
        uploadedOn: new Date().toLocaleDateString("en-CA"), // YYYY-MM-DD
        url: URL.createObjectURL(file),
      },
    });
  });

  const openPreview = () => {
    if (draft.resume.url) window.open(draft.resume.url, "_blank", "noopener");
    else toast.info("Preview isn't available for the sample resume. Upload one to preview it.");
  };

  const addSkill = () => {
    const skill = newSkill.trim();
    if (!skill) return;
    if (draft.skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      return void toast.error(`${skill} is already in your skills.`);
    }
    if (draft.skills.length >= MAX_SKILLS) {
      return void toast.error(`You can add up to ${MAX_SKILLS} skills.`);
    }
    update({ skills: [...draft.skills, skill] });
    setNewSkill("");
  };

  // TODO: send the profile to the API
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    setSaved(draft);
    toast.success("Profile updated");
  };

  const cancel = () => {
    setDraft(saved);
    setNewSkill("");
  };

  const closeDialog = () => setEditing(null);

  return (
    <div className="flex flex-col">
      {/* Profile header: shows the saved details, not the ones being typed */}
      <section
        aria-label="Profile header"
        className="flex flex-col justify-between gap-6 rounded-[28px] bg-ice p-7 md:flex-row md:items-center"
      >
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            <img
              src={draft.photo}
              alt={saved.name}
              className="h-28 w-28 rounded-full border-4 border-white bg-white object-cover"
            />
            <button
              type="button"
              aria-label="Change photo"
              onClick={photoPicker.open}
              className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-ink/90"
            >
              <Camera aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            {photoPicker.input}
          </div>
          <div className="min-w-0">
            <h2 className={cn(heading, "break-words text-[32px] leading-tight")}>{saved.name}</h2>
            <p className="mt-1 text-[15px] font-semibold text-ink">{headline}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[14px] text-ink/65">
              <MapPin
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-brand-icon"
                strokeWidth={1.75}
              />
              {saved.location}
            </p>
          </div>
        </div>

        <div className="flex w-full shrink-0 flex-col md:w-[240px] xl:w-[260px]">
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] font-medium text-ink/60">Profile completion</span>
            <span className={cn(heading, "text-[24px] leading-none")}>{profileCompletion}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Profile completion"
            aria-valuenow={profileCompletion}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white ring-1 ring-inset ring-ink/10"
          >
            <div
              className="h-full rounded-full bg-gold"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => document.getElementById("full-name")?.focus()}
            className={cn(outlineButton, "mt-4 h-10 w-full px-5 sm:w-auto sm:self-start")}
          >
            <Pencil aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            Edit profile
          </button>
        </div>
      </section>

      <form onSubmit={save}>
        <div className="mt-2 divide-y divide-ink/10">
          <Section title="Personal Information" hint="Employers see this when you apply.">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                id="full-name"
                label="Full name"
                autoComplete="name"
                pattern=".*\S.*"
                required
                {...bind("name")}
              />
              <Field
                id="dob"
                label="Date of birth"
                type="date"
                autoComplete="bday"
                max={new Date().toLocaleDateString("en-CA")}
                required
                {...bind("dob")}
              />
              <Field
                id="email"
                label="Email address"
                type="email"
                autoComplete="email"
                required
                {...bind("email")}
              />
              <div>
                <label htmlFor="mobile" className={label}>
                  Mobile number
                </label>
                <div className="flex min-h-[48px] w-full overflow-hidden rounded-[12px] border border-ink/20 bg-white focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
                  <span className="flex items-center border-r border-ink/20 bg-ice px-3.5 text-[15px] font-semibold text-ink">
                    +91
                  </span>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel-national"
                    pattern="\s*[6-9](\s*\d){9}\s*"
                    title="Enter a 10-digit mobile number"
                    required
                    className="w-full min-w-0 bg-transparent px-3.5 text-[15px] text-ink focus:outline-none"
                    {...bind("mobile")}
                  />
                </div>
              </div>
              <Field
                id="location"
                label="Location"
                className="sm:col-span-2"
                pattern=".*\S.*"
                required
                {...bind("location")}
              />
            </div>
          </Section>

          <Section title="Professional Summary" hint="Two or three lines about your work.">
            <textarea
              aria-label="Professional summary"
              maxLength={MAX_SUMMARY}
              value={draft.summary}
              onChange={(event) => update({ summary: event.target.value })}
              className={cn(field, "block h-[240px] resize-none py-4 leading-relaxed sm:h-[160px]")}
            />
            <p className="mt-2 text-right text-[12px] text-ink/60">
              {draft.summary.length} / {MAX_SUMMARY}
            </p>
          </Section>

          <Section title="Education" hint="Start with your highest qualification.">
            <ul className="divide-y divide-ink/10 border-b border-ink/10">
              {draft.education.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-start justify-between gap-4 py-5 first:pt-0 sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <h4 className={cn(heading, "text-[18px] leading-snug")}>{entry.degree}</h4>
                    <p className="mt-0.5 text-[14px] text-ink/65">{entry.school}</p>
                  </div>
                  <div className="flex items-center gap-5">
                    <p className="text-right text-[15px] font-semibold text-ink">
                      <span className="block text-[12px] font-normal text-ink/60">
                        Passing year
                      </span>
                      {entry.year}
                    </p>
                    <EditButton
                      name={entry.degree}
                      onClick={() => setEditing({ type: "education", entry })}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setEditing({ type: "education" })}
              className={cn(textButton, "mt-4")}
            >
              + Add education
            </button>
          </Section>

          <Section title="Work Experience" hint="Your most recent job comes first.">
            <ul className="divide-y divide-ink/10 border-b border-ink/10">
              {draft.experience.map((entry) => (
                <li key={entry.id} className="py-6 first:pt-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h4 className={cn(heading, "text-[18px] leading-snug")}>{entry.role}</h4>
                      <p className="mt-0.5 text-[14px] font-semibold text-ink">{entry.company}</p>
                      <p className="mt-0.5 text-[13px] text-ink/60">
                        {formatDate(entry.start)} – {entry.end ? formatDate(entry.end) : "Present"}{" "}
                        · {formatDuration(entry.start, entry.end)}
                      </p>
                    </div>
                    <EditButton
                      name={entry.role}
                      onClick={() => setEditing({ type: "experience", entry })}
                    />
                  </div>
                  {entry.highlights.length > 0 && (
                    <ul className="mt-3.5 space-y-2 text-[14px] text-ink/65">
                      {entry.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-[2px] w-2.5 shrink-0 bg-gold"
                          />
                          <span className="min-w-0 break-words">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setEditing({ type: "experience" })}
              className={cn(textButton, "mt-4")}
            >
              + Add experience
            </button>
          </Section>

          <Section title="Skills" hint={`Add up to ${MAX_SKILLS} skills.`}>
            <ul aria-label="Your skills" className="flex flex-wrap gap-2.5">
              {draft.skills.map((skill) => (
                <li
                  key={skill}
                  className="inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-full bg-ice py-1 pl-3.5 pr-2 text-[13px] font-semibold text-ink"
                >
                  <span className="min-w-0 break-words">{skill}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${skill}`}
                    onClick={() =>
                      update({ skills: draft.skills.filter((item) => item !== skill) })
                    }
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="text"
                aria-label="New skill"
                placeholder="Type a skill, e.g. Credit appraisal"
                maxLength={40}
                value={newSkill}
                onChange={(event) => setNewSkill(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault(); // add the skill instead of saving the form
                  addSkill();
                }}
                className={cn(field, "sm:flex-1")}
              />
              <button
                type="button"
                onClick={addSkill}
                className={cn(outlineButton, "h-12 shrink-0 px-6")}
              >
                Add skill
              </button>
            </div>
          </Section>

          <Section title="Resume" hint="PDF, DOC or DOCX, up to 5 MB.">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <ResumeThumbnail name={draft.name} role={draft.experience[0]?.role} />
              <div className="w-full min-w-0 flex-1">
                <p className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <FileText
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-brand-icon"
                    strokeWidth={1.75}
                  />
                  <span className="truncate">{draft.resume.name}</span>
                </p>
                <p className="mt-1 text-[13px] text-ink/60">
                  {formatSize(draft.resume.size)}, uploaded {formatDate(draft.resume.uploadedOn)}
                </p>
                <button type="button" onClick={openPreview} className={cn(textButton, "mt-2.5")}>
                  Open preview
                </button>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={resumePicker.open}
                    className={cn(primaryButton, "h-11 w-full px-5 sm:w-auto")}
                  >
                    <Upload
                      aria-hidden="true"
                      className="h-[18px] w-[18px]"
                      strokeWidth={1.75}
                    />
                    Upload resume
                  </button>
                  <button
                    type="button"
                    onClick={resumePicker.open}
                    className={cn(outlineButton, "h-11 w-full px-5 sm:w-auto")}
                  >
                    Replace resume
                  </button>
                  {resumePicker.input}
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* Action bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
          <p role="status" className="flex items-center gap-2 text-[14px] text-ink/65">
            <span
              aria-hidden="true"
              className={cn("h-2 w-2 rounded-full", hasChanges ? "bg-gold" : "bg-sage")}
            />
            {hasChanges ? "You have unsaved changes." : "No unsaved changes."}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              disabled={!hasChanges}
              onClick={cancel}
              className={cn(outlineButton, "h-12 w-full px-6 sm:w-auto")}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!hasChanges}
              className={cn(
                primaryButton,
                "h-12 w-full justify-between gap-3 pl-6 pr-1 sm:w-auto sm:justify-center",
              )}
            >
              Save Changes
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                <Check aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              </span>
            </button>
          </div>
        </div>
      </form>

      {/* Kept outside the form above so submitting a dialog doesn't also save the profile */}
      {editing?.type === "education" && (
        <EducationDialog
          entry={editing.entry}
          onClose={closeDialog}
          onSave={(entry) => {
            update({
              education: upsert(draft.education, entry).sort(
                (a, b) => Number(b.year) - Number(a.year),
              ),
            });
            closeDialog();
          }}
          onDelete={(id) => {
            update({ education: draft.education.filter((entry) => entry.id !== id) });
            closeDialog();
          }}
        />
      )}
      {editing?.type === "experience" && (
        <ExperienceDialog
          entry={editing.entry}
          onClose={closeDialog}
          onSave={(entry) => {
            // Current jobs first, then the latest start month
            update({
              experience: upsert(draft.experience, entry).sort(
                (a, b) =>
                  Number(b.end === null) - Number(a.end === null) ||
                  b.start.localeCompare(a.start),
              ),
            });
            closeDialog();
          }}
          onDelete={(id) => {
            update({ experience: draft.experience.filter((entry) => entry.id !== id) });
            closeDialog();
          }}
        />
      )}
    </div>
  );
}

// Decorative miniature of the resume
function ResumeThumbnail({ name, role }: { name: string; role?: string }) {
  const blocks = [
    { title: "Summary", lines: ["w-full", "w-11/12", "w-4/5"] },
    { title: "Experience", lines: ["w-full", "w-10/12", "w-full", "w-3/4"] },
    { title: "Education", lines: ["w-5/6", "w-2/3"] },
  ];

  return (
    <div
      aria-hidden="true"
      className="flex h-[236px] w-[168px] shrink-0 flex-col overflow-hidden rounded-lg border border-ink/15 bg-white p-3.5"
    >
      <p className={cn(heading, "truncate text-[13px] leading-tight")}>{name}</p>
      <p className="mt-0.5 truncate text-[8px] text-ink/60">{role}</p>
      <div className="mt-2 h-px w-full bg-gold" />
      {blocks.map(({ title, lines }) => (
        <div key={title} className="mt-2.5">
          <p className="text-[7px] font-semibold uppercase tracking-wider text-ink/60">{title}</p>
          <div className="mt-1 space-y-1">
            {lines.map((width, index) => (
              <div key={index} className={cn("h-1 rounded-full bg-ink/15", width)} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
