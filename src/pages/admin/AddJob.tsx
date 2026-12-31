import * as React from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Building,
  Building2,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  House,
  MapPin,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { adminPaths } from "@/routes/adminPaths";
import {api} from "@/lib/api";
import {JOBS}from "@/lib/url";

/* -------------------------------------------------------------------------- */
/* Options                                                                    */
/* -------------------------------------------------------------------------- */

const categories = [
  "Wealth Management",
  "Credit & Risk",
  "Operations",
  "Trading",
  "Finance",
  "Sales",
  "Research",
  "Customer Support",
  "Insurance",
];
const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const minExperienceOptions = [
  "Fresher",
  "1 year",
  "2 years",
  "3 years",
  "5 years",
  "8 years",
  "10 years",
];
const maxExperienceOptions = [
  "1 year",
  "2 years",
  "3 years",
  "5 years",
  "8 years",
  "10 years",
  "15 years",
];
const salaryPeriods = ["Per year", "Per month"];
const educationLevels = ["12th pass", "Diploma", "Graduate", "Postgraduate", "CA / CS / CMA"];

const workModes: { value: string; description: string; icon: LucideIcon }[] = [
  { value: "On-site", description: "At the office every day", icon: Building2 },
  { value: "Remote", description: "Work from home", icon: House },
  { value: "Hybrid", description: "Office and home", icon: Building },
];
const jobStatuses = ["Draft", "Published"];

const DESCRIPTION_MIN = 100;
const DESCRIPTION_MAX = 3000;

/* -------------------------------------------------------------------------- */
/* Form values and validation                                                 */
/* -------------------------------------------------------------------------- */

const emptyJob = {
  title: "",
  company: "",
  category: "",
  employmentType: "Full-time",
  openings: "",
  description: "",
  qualifications: "",
  education:"Graduate",
  skills: [] as string[],
  minExperience: "",
  maxExperience: "",
  responsibilities: "",
  location: "",
  workMode: "On-site",
  minCtc: "",
  maxCtc: "",
  salaryPeriod: "Per year",
  showSalary: true,
  deadline: "",
  status: "Draft",
  instructions: "",
};

type JobValues = typeof emptyJob;
type FieldName = keyof JobValues;
type TextFieldName = {
  [K in FieldName]: JobValues[K] extends string ? K : never;
}[FieldName];
type Errors = Partial<Record<FieldName, string>>;

const fieldNames = Object.keys(emptyJob) as FieldName[];

const requiredTextFields: TextFieldName[] = [
  "title",
  "company",
  "category",
  "employmentType",
  "openings",
  "description",
  "qualifications",
  "minExperience",
  "maxExperience",
  "responsibilities",
  "location",
  "minCtc",
  "maxCtc",
  "salaryPeriod",
  "deadline",
];

const toNumber = (value: string) => Number(value.replace(/\D/g, ""));

/** Indian digit grouping: 600000 -> 6,00,000 */
const formatRupees = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  return digits ? Number(digits).toLocaleString("en-IN") : "";
};

/** Today as YYYY-MM-DD in local time, the format date inputs use */
const getToday = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

function validate(values: JobValues): Errors {
  const errors: Errors = {};

  const openings = Number(values.openings);
  if (!Number.isInteger(openings) || openings < 1) errors.openings = "Enter at least 1 opening.";

  if (values.description.trim().length < DESCRIPTION_MIN) {
    errors.description = `Enter at least ${DESCRIPTION_MIN} characters.`;
  }

  // "Fresher" has no digits, so it counts as 0 years
  if (toNumber(values.maxExperience) < toNumber(values.minExperience)) {
    errors.maxExperience = "Maximum experience can't be less than the minimum.";
  }

  if (toNumber(values.minCtc) === 0) errors.minCtc = "Enter an amount above 0.";
  if (toNumber(values.maxCtc) <= toNumber(values.minCtc)) {
    errors.maxCtc = "Maximum CTC must be more than the minimum.";
  }

  if (values.deadline < getToday()) errors.deadline = "Choose today or a later date.";

  if (values.skills.length === 0) errors.skills = "This field is required.";
  for (const name of requiredTextFields) {
    if (!values[name].trim()) {
      errors[name] = name === "openings" ? "Enter at least 1 opening." : "This field is required.";
    }
  }
  return errors;
}
const toLakh = (value:string,period:string)=>{
  const rupees = toNumber(value);
  const perYear = period ==="Per month" ? rupees *12 : rupees;
  return Math.round(perYear/1000)/100;
}

function toBackendJob(values: JobValues, status: string) {
  return {
    title: values.title,
    company: values.company,
    category: values.category,
    location: values.location,
    jobType: values.employmentType,
    mode: values.workMode,
    education: values.education,
    skills: values.skills,
    minExperience: toNumber(values.minExperience),
    maxExperience: toNumber(values.maxExperience),
    minCtc: toLakh(values.minCtc, values.salaryPeriod),
    maxCtc: toLakh(values.maxCtc, values.salaryPeriod),
    description: values.description,
    openings: Number(values.openings) || 1,
    qualifications: values.qualifications,
    responsibilities: values.responsibilities,
    showSalary: values.showSalary,
    deadline: values.deadline,
    instructions: values.instructions,
    status,
  };
}

/* -------------------------------------------------------------------------- */
/* Form pieces                                                                */
/* -------------------------------------------------------------------------- */

const fieldId = (name: FieldName) => `job-${name}`;
const errorId = (name: FieldName) => `job-${name}-error`;

const labelClass = "mb-2 block text-[14px] font-semibold text-ink";
const controlClass =
  "w-full rounded-[12px] border border-ink/20 bg-white text-[14px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const controlErrorClass = "border-[1.5px] border-gold-dark";

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-gold-dark">
      *
    </span>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={title} className="border-t border-ink/10 py-9">
      <div className="flex flex-col gap-6 min-[1200px]:flex-row min-[1200px]:gap-10">
        <div className="min-[1200px]:w-[232px] min-[1200px]:shrink-0">
          <h3 className="font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {title}
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{description}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-x-5 gap-y-[22px] sm:grid-cols-2">
          {children}
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  error,
  required = true,
  wide,
  hint,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  required?: boolean;
  wide?: boolean;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2")}>
      <label htmlFor={fieldId(name)} className={labelClass}>
        {label} {required && <RequiredMark />}
      </label>
      {children}
      {hint && <div className="mt-1.5 text-[12px] text-ink/60">{hint}</div>}
      {error && (
        <p
          id={errorId(name)}
          className="mt-1.5 flex items-center gap-1 text-[12px] font-semibold text-gold-dark"
        >
          <CircleAlert aria-hidden="true" className="h-[13px] w-[13px] shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function ValidTick() {
  return (
    <CircleCheck
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-sage"
    />
  );
}

function SkillsInput({
  skills,
  error,
  onChange,
}: {
  skills: string[];
  error?: string;
  onChange: (skills: string[]) => void;
}) {
  const [draft, setDraft] = React.useState("");

  const addDraft = () => {
    const skill = draft.trim();
    setDraft("");
    if (skill && !skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      onChange([...skills, skill]);
    }
  };

  return (
    <div
      className={cn(
        "flex min-h-[48px] flex-wrap items-center gap-2 rounded-[12px] border border-ink/20 bg-white px-3 py-2 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand",
        error && controlErrorClass,
      )}
    >
      {skills.map((skill) => (
        <span
          key={skill}
          className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-ice px-3 py-1 text-[13px] font-semibold text-ink"
        >
          <span className="truncate">{skill}</span>
          <button
            type="button"
            aria-label={`Remove ${skill}`}
            onClick={() => onChange(skills.filter((item) => item !== skill))}
            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-ink/60 hover:bg-white hover:text-ink"
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <input
        id={fieldId("skills")}
        type="text"
        value={draft}
        placeholder="Type a skill and press Enter"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId("skills") : undefined}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            addDraft();
          }
        }}
        // Keep a skill that was typed but not confirmed with Enter
        onBlur={addDraft}
        className="min-w-[180px] flex-1 border-0 bg-transparent p-0 text-[14px] text-ink placeholder:text-ink/50 focus:outline-none"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

const secondaryButton =
  "h-[44px] whitespace-nowrap rounded-full border border-ink/15 bg-white px-5 text-[14px] font-semibold text-ink transition-colors hover:bg-white/80";
const focusRing = "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand";

// The sidebar, top bar and footer line come from AdminLayout
export function AddJob() {
  const [values, setValues] = React.useState(emptyJob);
    const navigate = useNavigate();
  // Fields whose errors may be shown: filled in and left, or part of a save attempt
  const [checked, setChecked] = React.useState<FieldName[]>([]);

  const allErrors = validate(values);
  const errorOf = (name: FieldName) => (checked.includes(name) ? allErrors[name] : undefined);

  const setValue = <K extends FieldName>(name: K, value: JobValues[K]) =>
    setValues((prev) => ({ ...prev, [name]: value }));

  const checkOnBlur = (name: TextFieldName) => {
    if (values[name].trim()) setChecked((prev) => (prev.includes(name) ? prev : [...prev, name]));
  };

  // Props shared by every input, select and textarea
  const control = (name: TextFieldName, className?: string) => {
    const error = errorOf(name);
    return {
      id: fieldId(name),
      name,
      value: values[name],
      "aria-required": requiredTextFields.includes(name),
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? errorId(name) : undefined,
      onBlur: () => checkOnBlur(name),
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
      ) => setValue(name, event.target.value),
      className: cn(controlClass, className, error && controlErrorClass),
    };
  };

  const isValid = (name: TextFieldName) => Boolean(values[name].trim()) && !allErrors[name];

  const renderSelect = (name: TextFieldName, options: string[], placeholder?: string) => (
    <div className="relative">
      <select {...control(name, "h-[48px] appearance-none pl-3.5 pr-10")}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
      />
    </div>
  );

  const renderCtc = (name: "minCtc" | "maxCtc") => (
    <div className="relative">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-ink/70"
      >
        ₹
      </span>
      <input
        {...control(name, "h-[48px] pl-8 pr-10")}
        type="text"
        inputMode="numeric"
        onChange={(event) => setValue(name, formatRupees(event.target.value))}
      />
      {isValid(name) && <ValidTick />}
    </div>
  );

  /** Shows errors for the given fields and moves to the first one. Returns true if all are valid. */
  const check = (names: FieldName[]) => {
    setChecked(names);
    const firstInvalid = names.find((name) => allErrors[name]);
    if (!firstInvalid) return true;
    const element = document.getElementById(fieldId(firstInvalid));
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  };

  // TODO: send `values` to the admin API, then go to Manage Jobs
  const publish = async(event: React.FormEvent) => {
    event.preventDefault();
    if (!check(fieldNames)) return;
    try{
      await api.post(JOBS.all, toBackendJob(values, "Published"));
      toast.success("Job published .");
      navigate(adminPaths.jobs);
    }catch (error){
      const message = axios.isAxiosError(error)&& error.response?.data?.message;
      toast.error(message || "Could not publish the job");
    }
  };

  // A draft can be incomplete; it only needs a title to be found again
  const saveDraft = async() => {
    if (!check(["title"])) return;
    try{
    await api.post(JOBS.all,toBackendJob(values,"Draft"));
    toast.success("Draft saved");
    navigate(adminPaths.jobs);
    }catch(error){
      const message = axios.isAxiosError(error)&&error.response?.data?.message;
      toast.error(message||"Could not save the draft")
    }
  };

  return (
    <>
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            Add New Job
          </h2>
          <p className="mt-1 text-[15px] text-ink/65">
            Create a new job opportunity for candidates.
          </p>
        </div>
        <p className="text-[13px] text-ink/60">
          <RequiredMark /> Required field
        </p>
      </div>

      <form noValidate onSubmit={publish} className="flex flex-col">
        <FormSection
          title="Basic Job Information"
          description="What the role is and who is hiring."
        >
          <Field name="title" label="Job Title" error={errorOf("title")}>
            <div className="relative">
              <input {...control("title", "h-[48px] pl-3.5 pr-10")} type="text" />
              {isValid("title") && <ValidTick />}
            </div>
          </Field>
          <Field name="company" label="Company / Department" error={errorOf("company")}>
            <div className="relative">
              <input {...control("company", "h-[48px] pl-3.5 pr-10")} type="text" />
              {isValid("company") && <ValidTick />}
            </div>
          </Field>
          <Field name="category" label="Job Category" error={errorOf("category")}>
            {renderSelect("category", categories, "Select a category")}
          </Field>
          <Field name="employmentType" label="Employment Type" error={errorOf("employmentType")}>
            {renderSelect("employmentType", employmentTypes)}
          </Field>
          <Field name="openings" label="Number of Openings" error={errorOf("openings")}>
            <div className="relative">
              <input {...control("openings", "h-[48px] pl-3.5 pr-10")} type="number" min={1} />
              {isValid("openings") && <ValidTick />}
            </div>
          </Field>
          <Field
            name="description"
            label="Job Description"
            error={errorOf("description")}
            wide
            hint={
              <div className="flex items-center justify-between gap-4">
                <span>At least {DESCRIPTION_MIN} characters</span>
                <span>
                  {values.description.length.toLocaleString("en-IN")} /{" "}
                  {DESCRIPTION_MAX.toLocaleString("en-IN")}
                </span>
              </div>
            }
          >
            <textarea
              {...control("description", "block px-3.5 py-3 leading-6")}
              rows={5}
              maxLength={DESCRIPTION_MAX}
              placeholder="Describe the role, the team and what a normal day looks like."
            />
          </Field>
        </FormSection>

        <FormSection title="Job Requirements" description="Who should apply.">
          <Field
            name="qualifications"
            label="Required Qualifications"
            error={errorOf("qualifications")}
            wide
          >
            <input
              {...control("qualifications", "h-[48px] px-3.5")}
              type="text"
              placeholder="For example: MBA Finance, B.Com, NISM Series V-A"
            />
          </Field>
          <Field name="education" label="Education" error = {errorOf("education")} wide>
            {renderSelect("education",educationLevels)}
          </Field>
          <Field name="skills" label="Required Skills" error={errorOf("skills")} wide>
            <SkillsInput
              skills={values.skills}
              error={errorOf("skills")}
              onChange={(skills) => setValue("skills", skills)}
            />
          </Field>
          <Field name="minExperience" label="Minimum Experience" error={errorOf("minExperience")}>
            {renderSelect("minExperience", minExperienceOptions, "Select years")}
          </Field>
          <Field name="maxExperience" label="Maximum Experience" error={errorOf("maxExperience")}>
            {renderSelect("maxExperience", maxExperienceOptions, "Select years")}
          </Field>
          <Field
            name="responsibilities"
            label="Job Responsibilities"
            error={errorOf("responsibilities")}
            wide
          >
            <textarea
              {...control("responsibilities", "block px-3.5 py-3 leading-6")}
              rows={5}
              placeholder="List the main responsibilities, one on each line."
            />
          </Field>
        </FormSection>

        <FormSection title="Location and Work Details" description="Where the person will work.">
          <Field name="location" label="Job Location" error={errorOf("location")} wide>
            <div className="relative">
              <MapPin
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-brand-icon"
              />
              <input
                {...control("location", "h-[48px] pl-10 pr-3.5")}
                type="text"
                placeholder="City and state, for example: Jaipur, Rajasthan"
              />
            </div>
          </Field>
          <fieldset className="min-w-0 sm:col-span-2">
            <legend className={labelClass}>
              Work Mode <RequiredMark />
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {workModes.map(({ value, description, icon: Icon }) => (
                <label
                  key={value}
                  className={cn(
                    "relative flex cursor-pointer items-start gap-3 rounded-[12px] border p-4 transition-colors",
                    focusRing,
                    values.workMode === value
                      ? "border-brand bg-ice ring-[0.5px] ring-brand"
                      : "border-ink/20 bg-white",
                  )}
                >
                  <input
                    type="radio"
                    name="workMode"
                    value={value}
                    checked={values.workMode === value}
                    onChange={() => setValue("workMode", value)}
                    className="sr-only"
                  />
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-icon"
                    strokeWidth={1.8}
                  />
                  <span>
                    <span className="block text-[14px] font-semibold text-ink">{value}</span>
                    <span className="mt-0.5 block text-[12px] text-ink/60">{description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </FormSection>

        <FormSection title="Salary Details" description="Enter amounts in Indian Rupees.">
          <Field name="minCtc" label="Minimum CTC" error={errorOf("minCtc")}>
            {renderCtc("minCtc")}
          </Field>
          <Field name="maxCtc" label="Maximum CTC" error={errorOf("maxCtc")}>
            {renderCtc("maxCtc")}
          </Field>
          <Field name="salaryPeriod" label="Salary Period" error={errorOf("salaryPeriod")}>
            {renderSelect("salaryPeriod", salaryPeriods)}
          </Field>
          <div className="flex items-center justify-between gap-4 sm:pt-6">
            <div>
              <p id="show-salary-label" className="text-[14px] font-semibold text-ink">
                Show salary publicly
              </p>
              <p className="text-[12px] text-ink/60">Candidates see the range on the job page</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={values.showSalary}
              aria-labelledby="show-salary-label"
              onClick={() => setValue("showSalary", !values.showSalary)}
              className={cn(
                "inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                values.showSalary ? "bg-brand" : "bg-ink/20",
              )}
            >
              <span
                className={cn(
                  "h-[18px] w-[18px] rounded-full bg-white transition-transform",
                  values.showSalary ? "translate-x-[23px]" : "translate-x-[3px]",
                )}
              />
            </button>
          </div>
        </FormSection>

        <FormSection
          title="Application Details"
          description="How and until when people can apply."
        >
          <Field name="deadline" label="Application Deadline" error={errorOf("deadline")}>
            <input
              {...control("deadline", cn("h-[48px] px-3.5", !values.deadline && "text-ink/50"))}
              type="date"
              min={getToday()}
            />
          </Field>
          <fieldset className="min-w-0">
            <legend className={labelClass}>
              Job Status <RequiredMark />
            </legend>
            <div className="grid h-[48px] grid-cols-2 rounded-[12px] border border-ink/20 bg-white p-1">
              {jobStatuses.map((status) => (
                <label
                  key={status}
                  className={cn(
                    "relative flex cursor-pointer items-center justify-center rounded-[9px] text-[14px] font-semibold transition-colors",
                    focusRing,
                    values.status === status ? "bg-ink text-white" : "text-ink/75",
                  )}
                >
                  <input
                    type="radio"
                    name="status"
                    value={status}
                    checked={values.status === status}
                    onChange={() => setValue("status", status)}
                    className="sr-only"
                  />
                  {status}
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-[12px] text-ink/60">Drafts are visible only to admins.</p>
          </fieldset>
          <Field
            name="instructions"
            label="Application Instructions"
            required={false}
            wide
            hint="Optional"
          >
            <textarea
              {...control("instructions", "block px-3.5 py-3 leading-6")}
              rows={3}
              placeholder="Tell candidates which documents to attach or what happens next."
            />
          </Field>
        </FormSection>

        <div className="mt-2 flex flex-col-reverse gap-3 rounded-[20px] bg-ice px-6 py-[18px] sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={adminPaths.jobs}
            className="flex h-[44px] items-center justify-center whitespace-nowrap rounded-full px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-white/60"
          >
            Cancel
          </Link>
          <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={saveDraft} className={secondaryButton}>
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => toast.info("Preview Job isn't connected yet.")}
              className={secondaryButton}
            >
              Preview Job
            </button>
            <button
              type="submit"
              className="h-[44px] whitespace-nowrap rounded-full bg-brand px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Publish Job
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
