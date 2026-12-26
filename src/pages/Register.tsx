import * as React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { AUTH } from "@/lib/url";
import axios from "axios";
import{
  GoogleButton,
  MobileField,
  OrDivider,
  PasswordField,
  SubmitButton,
  TextField,
} from "@/components/auth/AuthFields";

const strengthLabels = ["Strength", "Weak", "Fair", "Good", "Strong"];

const sectionTitle = "mb-5 font-display text-[19px] font-semibold tracking-[-0.02em]";

function PasswordStrength({ password }: { password: string }) {
  const criteria = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "A letter", met: /[a-zA-Z]/.test(password) },
    { label: "A number", met: /[0-9]/.test(password) },
  ];
  const score = criteria.filter(({ met }) => met).length + (password.length >= 12 ? 1 : 0);

  return (
    <div>
      <div className="mt-3 flex items-center gap-3">
        <div aria-hidden="true" className="flex flex-1 gap-1.5">
          {[1, 2, 3, 4].map((bar) => (
            <span
              key={bar}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                bar <= score ? "bg-brand" : "bg-ink/10",
              )}
            />
          ))}
        </div>
        <span className="w-12 text-right text-[12px] text-ink/45">{strengthLabels[score]}</span>
      </div>
      <ul className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px]">
        {criteria.map(({ label, met }) => (
          <li
            key={label}
            className={cn("flex items-center gap-1.5", met ? "text-ink" : "text-ink/55")}
          >
            <span
              className={cn(
                "flex h-3.5 w-3.5 items-center justify-center rounded-full border text-white",
                met ? "border-brand bg-brand" : "border-ink/25",
              )}
            >
              {met && <Check className="h-2.5 w-2.5" strokeWidth={4} />}
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The Register half of the LoginRegister page */
export function RegisterForm({
  email,
  onEmailChange,
}: {
  email: string;
  onEmailChange: (email: string) => void;
}) {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");

  const isPasswordValid =
    password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
  const isMismatch = confirm !== "" && confirm !== password;

  // TODO: connect to the registration API
  const onSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
    const form = new FormData(event.currentTarget);
    const details ={
      fullName: form.get("full-name"),email,
      mobile: form.get("mobile"), 
      location: form.get("location"),password,
    };
    try{
    const response = await api.post(AUTH.register, details);
    toast.success(response.data.message);
    }catch(error){
      const message = axios.isAxiosError(error) && error.response?.data?.message;
    toast.error(message || "Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <h1 className="mb-1.5 font-display text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[38px]">
        Create your account
      </h1>
      <p className="mb-7 text-[16px] leading-[1.6] text-ink/65">
        Your details fill in each application for you.
      </p>

      <form onSubmit={onSubmit}>
        <h2 className={sectionTitle}>Personal information</h2>
        <div className="space-y-5">
          <TextField id="full-name" label="Full name" autoComplete="name" required />
          <TextField
            id="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            required
          />
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <MobileField
              id="mobile"
              label="Mobile number"
              autoComplete="tel-national"
              placeholder="98765 43210"
              pattern="[6-9][0-9]{4} ?[0-9]{5}"
              title="Enter a 10-digit Indian mobile number"
              required
            />
            <TextField
              id="location"
              label="Current location"
              autoComplete="address-level2"
              placeholder="City or town"
              required
            />
          </div>
        </div>

        <h2 className={cn(sectionTitle, "mt-7 border-t border-ink/10 pt-7")}>
          Account credentials
        </h2>
        <div className="space-y-5">
          <div>
            <PasswordField
              id="password"
              label="Password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              invalidMessage={
                password && !isPasswordValid
                  ? "Use at least 8 characters, with a letter and a number."
                  : ""
              }
              required
            />
            <PasswordStrength password={password} />
          </div>
          <div>
            <PasswordField
              id="confirm-password"
              label="Confirm password"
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

        <div className="my-6 flex items-start gap-3 rounded-2xl bg-ice p-4">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            required
            className="h-5 w-5 shrink-0 cursor-pointer accent-brand"
          />
          <label htmlFor="terms" className="cursor-pointer text-[14px] leading-[1.5] text-ink/80">
            I agree to the{" "}
            <Link to="/terms" className="font-semibold text-brand hover:underline">
              Terms &amp; Conditions
            </Link>{" "}
            and have read the{" "}
            <Link to="/privacy-policy" className="font-semibold text-brand hover:underline">
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        <SubmitButton>Register</SubmitButton>
      </form>

      <div className="my-6">
        <OrDivider />
      </div>
      <GoogleButton onClick={() => toast.info("Google registration isn't connected yet.")}>
        Register with Google
      </GoogleButton>
    </>
  );
}
