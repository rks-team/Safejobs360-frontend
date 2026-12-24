import * as React from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  GoogleButton,
  OrDivider,
  PasswordField,
  SubmitButton,
  TextField,
} from "@/components/auth/AuthFields";

/** The Login half of the LoginRegister page */
export function LoginForm({
  email,
  onEmailChange,
}: {
  email: string;
  onEmailChange: (email: string) => void;
}) {
  // TODO: connect to the authentication API
  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    toast.info("Login isn't connected yet.");
  };

  return (
    <>
      <h1 className="mb-1.5 font-display text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[38px]">
        Welcome back
      </h1>
      <p className="mb-6 text-[16px] text-ink/65">Log in to continue your career journey.</p>

      <form onSubmit={onSubmit}>
        <div className="space-y-5">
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
          <PasswordField
            id="password"
            label="Password"
            autoComplete="current-password"
            required
          />
        </div>

        <div className="mb-6 mt-4 flex items-center justify-between">
          <label className="flex cursor-pointer select-none items-center gap-2.5 text-[14px] text-ink/70">
            <input type="checkbox" name="remember" className="h-5 w-5 accent-brand" />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-[14px] font-semibold text-brand hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <SubmitButton>Login</SubmitButton>
      </form>

      <div className="my-6">
        <OrDivider />
      </div>
      <GoogleButton onClick={() => toast.info("Google login isn't connected yet.")}>
        Continue with Google
      </GoogleButton>
    </>
  );
}
