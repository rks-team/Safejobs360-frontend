import * as React from "react";
import { ChevronDown, Download, Pause, Pencil, Trash2, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { PasswordField } from "@/components/auth/AuthFields";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

/* ---------- Shared styles ---------- */

const heading = "font-display font-semibold tracking-[-0.02em] text-ink";
const label = "mb-1.5 block text-[14px] font-semibold text-ink";
const field =
  "h-12 w-full rounded-[12px] border border-ink/20 bg-white px-4 text-[15px] text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const button =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14px] font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50";
const outlineButton = cn(button, "border border-ink/20 bg-white text-ink hover:bg-ice");
const primaryButton = cn(button, "bg-brand px-6 text-white hover:bg-brand-hover");
const darkButton = cn(button, "bg-ink text-white hover:bg-ink/90");

/* ---------- Sample data (replace with API data) ---------- */

const initialAccount = {
  name: "Rahul Mehta",
  email: "rahul.mehta@example.com",
  phone: "98765 43210",
};

type Account = typeof initialAccount;

const initialPreferences = {
  email: true,
  applicationStatus: true,
  interviews: true,
  jobAlerts: true,
  marketing: false,
  profileVisibility: "verified",
  resumeVisibility: "applied",
  recruiterContact: true,
};

type Preferences = typeof initialPreferences;

const notifications = [
  { key: "email", title: "Email notifications", hint: "Receive account updates by email" },
  {
    key: "applicationStatus",
    title: "Application status updates",
    hint: "When a recruiter changes your status",
  },
  { key: "interviews", title: "Interview notifications", hint: "Invites, changes and reminders" },
  { key: "jobAlerts", title: "Recommended job alerts", hint: "New jobs that match your profile" },
  {
    key: "marketing",
    title: "Marketing and promotional emails",
    hint: "Courses, events and offers",
  },
] as const;

const profileVisibilityOptions = [
  { value: "verified", label: "Verified recruiters" },
  { value: "everyone", label: "Everyone" },
  { value: "only-me", label: "Only me" },
];

const resumeVisibilityOptions = [
  { value: "applied", label: "Jobs I apply to" },
  { value: "verified", label: "Verified recruiters" },
  { value: "only-me", label: "Only me" },
];

/* ---------- Small components ---------- */

function Card({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="flex min-w-0 flex-col rounded-3xl border border-ink/10 bg-white p-5 sm:p-7"
    >
      <h3 className={cn(heading, "text-[21px] leading-snug")}>{title}</h3>
      <p className="mt-1 text-[13px] text-ink/60">{hint}</p>
      {children}
    </section>
  );
}

function SwitchRow({
  title,
  hint,
  checked,
  onChange,
}: {
  title: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div>
        <p className="text-[15px] font-semibold text-ink">{title}</p>
        <p className="mt-0.5 text-[13px] text-ink/60">{hint}</p>
      </div>
      <Switch
        aria-label={title}
        checked={checked}
        onCheckedChange={onChange}
        className="h-6 w-11 data-[state=checked]:bg-brand data-[state=unchecked]:bg-ink/20 [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-5"
      />
    </div>
  );
}

function SelectRow({
  title,
  hint,
  value,
  options,
  onChange,
}: {
  title: string;
  hint: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[15px] font-semibold text-ink">{title}</p>
        <p className="mt-0.5 text-[13px] text-ink/60">{hint}</p>
      </div>
      <div className="relative w-full shrink-0 sm:w-[180px]">
        <select
          aria-label={title}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            field,
            "h-11 cursor-pointer appearance-none pl-3.5 pr-9 text-[14px] font-medium",
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}

function ManagementRow({
  icon: Icon,
  title,
  hint,
  children,
}: {
  icon: LucideIcon;
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ice text-brand-icon">
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div>
          <p className="text-[15px] font-semibold text-ink">{title}</p>
          <p className="mt-0.5 text-[13px] text-ink/60">{hint}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

/* ---------- Dialogs ---------- */

function EditAccountDialog({
  account,
  onSave,
}: {
  account: Account;
  onSave: (account: Account) => void;
}) {
  const [open, setOpen] = React.useState(false);

  // TODO: send the new details to the API
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    onSave({ name: text("name"), email: text("email"), phone: text("phone") });
    setOpen(false);
    toast.success("Account information updated");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={cn(outlineButton, "w-full sm:w-auto")}>
        <Pencil aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
        Edit Account Information
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[480px] overflow-y-auto">
        <div className="pr-8">
          <DialogTitle className={cn(heading, "text-[24px]")}>Edit account information</DialogTitle>
          <DialogDescription className="mt-1.5 text-[14px] text-ink/65">
            Used to sign in and to contact you about your applications.
          </DialogDescription>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="account-name" className={label}>
              Full Name
            </label>
            <input
              id="account-name"
              name="name"
              autoComplete="name"
              defaultValue={account.name}
              pattern=".*\S.*"
              required
              className={field}
            />
          </div>
          <div>
            <label htmlFor="account-email" className={label}>
              Email Address
            </label>
            <input
              id="account-email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={account.email}
              required
              className={field}
            />
          </div>
          <div>
            <label htmlFor="account-phone" className={label}>
              Phone Number
            </label>
            <div className="flex h-12 overflow-hidden rounded-[12px] border border-ink/20 bg-white focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
              <span className="flex items-center border-r border-ink/20 bg-ice px-3.5 text-[15px] font-semibold text-ink">
                +91
              </span>
              <input
                id="account-phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                defaultValue={account.phone}
                pattern="\s*[6-9](\s*\d){9}\s*"
                title="Enter a 10-digit mobile number"
                required
                className="w-full min-w-0 bg-transparent px-3.5 text-[15px] text-ink focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose className={outlineButton}>Cancel</DialogClose>
            <button type="submit" className={primaryButton}>
              Save
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ConfirmContent({
  icon: Icon,
  iconClassName,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  iconClassName: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[480px] gap-0 overflow-y-auto sm:p-7">
      <span
        className={cn("flex h-12 w-12 items-center justify-center rounded-full", iconClassName)}
      >
        <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
      </span>
      <DialogTitle className={cn(heading, "mt-4 text-[24px]")}>{title}</DialogTitle>
      <DialogDescription className="mt-2 text-[14px] leading-relaxed text-ink/65">
        {description}
      </DialogDescription>
      {children}
    </DialogContent>
  );
}

function DeactivateDialog() {
  return (
    <Dialog>
      <DialogTrigger className={cn(outlineButton, "w-full shrink-0 sm:w-[176px]")}>
        Deactivate
      </DialogTrigger>
      <ConfirmContent
        icon={Pause}
        iconClassName="bg-ice text-brand-icon"
        title="Deactivate your account?"
        description="Recruiters will not see your profile or resume, and job alerts will stop. Sign in at any time to turn your account back on."
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <DialogClose className={outlineButton}>Keep My Account</DialogClose>
          {/* TODO: deactivate through the API, then sign the user out */}
          <DialogClose
            className={cn(primaryButton, "px-5")}
            onClick={() => toast.info("Deactivating your account isn't available yet.")}
          >
            Deactivate Account
          </DialogClose>
        </div>
      </ConfirmContent>
    </Dialog>
  );
}

function DeleteDialog() {
  const [confirmation, setConfirmation] = React.useState("");

  return (
    <Dialog onOpenChange={() => setConfirmation("")}>
      <DialogTrigger className={cn(darkButton, "w-full shrink-0 sm:w-[176px]")}>
        Delete Account
      </DialogTrigger>
      <ConfirmContent
        icon={Trash2}
        iconClassName="bg-sand text-ink"
        title="Delete your account permanently?"
        description="Your profile, resume, saved jobs and all applications will be removed. This cannot be undone."
      >
        <label
          htmlFor="delete-confirmation"
          className="mb-1.5 mt-4 block text-[13px] font-semibold text-ink"
        >
          Type DELETE to confirm
        </label>
        <input
          id="delete-confirmation"
          placeholder="DELETE"
          autoComplete="off"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          className={field}
        />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <DialogClose className={outlineButton}>Keep My Account</DialogClose>
          {/* TODO: delete through the API, then sign the user out */}
          <DialogClose
            disabled={confirmation !== "DELETE"}
            className={darkButton}
            onClick={() => toast.info("Deleting your account isn't available yet.")}
          >
            Delete Permanently
          </DialogClose>
        </div>
      </ConfirmContent>
    </Dialog>
  );
}

/* ---------- Change password ---------- */

function ChangePasswordCard() {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");

  const isWeak =
    password !== "" &&
    !(password.length >= 8 && /\d/.test(password) && /[^A-Za-z0-9\s]/.test(password));
  const isMismatch = confirm !== "" && confirm !== password;

  // TODO: change the password through the API
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    toast.info("Changing your password isn't available yet.");
  };

  return (
    <Card title="Change Password" hint="Use at least 8 characters with a number and a symbol.">
      <form onSubmit={submit} className="mt-5 flex flex-1 flex-col">
        <div className="space-y-4">
          <PasswordField
            id="current-password"
            label="Current Password"
            placeholder="Enter current password"
            autoComplete="current-password"
            required
          />
          <PasswordField
            id="new-password"
            label="New Password"
            placeholder="Enter new password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            invalidMessage={
              isWeak ? "Use at least 8 characters with a number and a symbol." : ""
            }
            required
          />
          <div>
            <PasswordField
              id="confirm-password"
              label="Confirm New Password"
              placeholder="Re-enter new password"
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              invalidMessage={isMismatch ? "Passwords don't match." : ""}
              aria-invalid={isMismatch}
              aria-describedby="confirm-password-error"
              required
            />
            <p id="confirm-password-error" aria-live="polite" className="text-[13px] text-red-600">
              {isMismatch && <span className="mt-2 block">Passwords don't match.</span>}
            </p>
          </div>
        </div>
        <div className="mt-auto pt-6">
          <button type="submit" className={cn(primaryButton, "w-full sm:w-auto")}>
            Update Password
          </button>
        </div>
      </form>
    </Card>
  );
}

/* ---------- Page ---------- */

// The sidebar, top bar and footer line come from UserLayout
export function AccountSettings() {
  const [account, setAccount] = React.useState(initialAccount);
  const [saved, setSaved] = React.useState(initialPreferences);
  const [preferences, setPreferences] = React.useState(initialPreferences);

  const hasChanges = (Object.keys(saved) as (keyof Preferences)[]).some(
    (key) => saved[key] !== preferences[key],
  );
  const update = (changes: Partial<Preferences>) =>
    setPreferences((current) => ({ ...current, ...changes }));

  // TODO: send the preferences to the API
  const savePreferences = () => {
    setSaved(preferences);
    toast.success("Preferences saved");
  };

  const accountRows = [
    { title: "Full Name", value: account.name },
    { title: "Email Address", value: account.email },
    { title: "Phone Number", value: `+91 ${account.phone}` },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className={cn(heading, "text-[28px] leading-tight sm:text-[34px]")}>
          Account Settings
        </h2>
        <p className="mt-1.5 text-[15px] text-ink/65">
          Manage your account, security and notification preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card
          title="Personal Account Information"
          hint="Used to sign in and to contact you about your applications."
        >
          <dl className="mt-5 divide-y divide-ink/10">
            {accountRows.map(({ title, value }) => (
              <div key={title} className="py-4 first:pt-0 last:pb-0">
                <dt className="text-[13px] text-ink/60">{title}</dt>
                <dd className="mt-1 break-words text-[15px] font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto pt-6">
            <EditAccountDialog account={account} onSave={setAccount} />
          </div>
        </Card>

        <ChangePasswordCard />

        <Card title="Notification Preferences" hint="Choose what we send you.">
          <div className="mt-5 divide-y divide-ink/10">
            {notifications.map(({ key, title, hint }) => (
              <SwitchRow
                key={key}
                title={title}
                hint={hint}
                checked={preferences[key]}
                onChange={(checked) => update({ [key]: checked })}
              />
            ))}
          </div>
        </Card>

        <Card title="Privacy Preferences" hint="Control what recruiters can see.">
          <div className="mt-5 divide-y divide-ink/10">
            <SelectRow
              title="Profile visibility"
              hint="Who can view your profile"
              value={preferences.profileVisibility}
              options={profileVisibilityOptions}
              onChange={(value) => update({ profileVisibility: value })}
            />
            <SelectRow
              title="Resume visibility"
              hint="Who can open your resume"
              value={preferences.resumeVisibility}
              options={resumeVisibilityOptions}
              onChange={(value) => update({ resumeVisibility: value })}
            />
            <SwitchRow
              title="Allow recruiters to contact me"
              hint="Recruiters can message you about jobs"
              checked={preferences.recruiterContact}
              onChange={(checked) => update({ recruiterContact: checked })}
            />
          </div>
        </Card>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-ice px-6 py-[18px] sm:flex-row sm:items-center">
        <p className="text-[14px] text-ink">
          Changes to notifications and privacy apply after you save.
        </p>
        <button
          type="button"
          disabled={!hasChanges}
          onClick={savePreferences}
          className={cn(primaryButton, "w-full shrink-0 sm:w-auto")}
        >
          Save Changes
        </button>
      </div>

      <Card title="Account Management" hint="Download a copy of your data, or close your account.">
        <div className="mt-5 divide-y divide-ink/10">
          <ManagementRow
            icon={Download}
            title="Download my data"
            hint="Get your profile, resume and application history as a ZIP file."
          >
            {/* TODO: download the ZIP from the API */}
            <button
              type="button"
              onClick={() => toast.info("Downloading your data isn't available yet.")}
              className={cn(outlineButton, "w-full shrink-0 sm:w-[176px]")}
            >
              Download Data
            </button>
          </ManagementRow>
          <ManagementRow
            icon={Pause}
            title="Deactivate account"
            hint="Hide your profile until you sign in again. Your data is kept."
          >
            <DeactivateDialog />
          </ManagementRow>
          <ManagementRow
            icon={Trash2}
            title="Delete account"
            hint="Permanently remove your profile, resume and applications."
          >
            <DeleteDialog />
          </ManagementRow>
        </div>
      </Card>
    </div>
  );
}
