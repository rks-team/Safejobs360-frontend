import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

const inputStyles =
  "h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-ink/40 focus:border-brand focus:ring-[3px] focus:ring-brand/10";

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
};

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[14px] font-semibold">
      {children}
    </label>
  );
}

export function TextField({ id, label, className, ...props }: FieldProps) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input id={id} name={id} className={cn(inputStyles, className)} {...props} />
    </div>
  );
}

export function MobileField({ id, label, ...props }: FieldProps) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex h-12 overflow-hidden rounded-xl border border-ink/15 transition focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/10">
        <span className="flex shrink-0 items-center border-r border-ink/10 bg-ice px-3.5 text-[14px] font-semibold">
          +91
        </span>
        <input
          id={id}
          name={id}
          type="tel"
          className="w-full min-w-0 bg-white px-3.5 text-[15px] text-ink outline-none placeholder:text-ink/40"
          {...props}
        />
      </div>
    </div>
  );
}

type PasswordFieldProps = Omit<FieldProps, "type"> & {
  /** When set, blocks submitting and is shown by the browser as the reason */
  invalidMessage?: string;
};

export function PasswordField({
  id,
  label,
  invalidMessage = "",
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.setCustomValidity(invalidMessage);
  }, [invalidMessage]);

  const Icon = visible ? EyeOff : Eye;

  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          className={cn(inputStyles, "pr-11")}
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((prev) => !prev)}
          className={cn(
            "absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors hover:text-ink",
            visible ? "text-brand" : "text-ink/45",
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="flex h-14 w-full items-center justify-between rounded-full bg-brand pl-7 pr-2 text-[16px] font-semibold text-white transition-colors hover:bg-brand-deep"
    >
      {children}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink">
        <ArrowRight className="h-5 w-5" />
      </span>
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-ink/10" />
      <span className="text-[13px] text-ink/45">or</span>
      <span className="h-px flex-1 bg-ink/10" />
    </div>
  );
}

export function GoogleButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative mx-auto flex h-10 w-full max-w-[320px] items-center justify-center rounded-full border border-ink/15 bg-white px-4 text-[14px] font-semibold transition-colors hover:bg-ice/50"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-4 h-[18px] w-[18px]">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
      {children}
    </button>
  );
}

export function LegalLinks() {
  return (
    <div className="flex items-center justify-center gap-6 text-[13px] text-ink/50">
      <Link to="/privacy-policy" className="transition-colors hover:text-ink">
        Privacy Policy
      </Link>
      <Link to="/terms" className="transition-colors hover:text-ink">
        Terms &amp; Conditions
      </Link>
    </div>
  );
}
