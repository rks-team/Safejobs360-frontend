import * as React from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AuthLayout } from "@/components/auth/AuthLayout";
import {
  GoogleButton,
  LegalLinks,
  OrDivider,
  PasswordField,
  SubmitButton,
  TextField,
} from "@/components/auth/AuthFields";

function LoginPanel() {
  return (
    <>
      <div className="mb-6 h-[3px] w-14 bg-gold" />
      <p className="mb-3 text-[16px] text-white/70">Careers in</p>
      <p className="mb-8 font-display text-[52px] font-semibold leading-[1.08] tracking-[-0.02em] xl:text-[64px]">
        <span className="block">Banking</span>
        <span className="block">Broking</span>
        <span className="block">Insurance</span>
        <span className="block`">Accounts</span>
      </p>
      <p className="text-[16px] leading-relaxed text-white/70">
        One SAFE account for SafeJobs360 and SAFE courses.
        <br />
        Sign in to apply for jobs and follow your applications.
      </p>
    </>
  );
}

export function Login() {
  // TODO: connect to the authentication API
  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    toast.info("Sign in isn't connected yet.");
  };

  return (
    <AuthLayout panel={<LoginPanel />}>
      <div className="mx-auto w-full max-w-[420px] pb-12 pt-10">
        <h1 className="mb-2 font-display text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
          Welcome Back!
        </h1>
        <p className="mb-8 text-[16px] text-ink/60">Sign in to continue your career journey.</p>

        <form onSubmit={onSubmit}>
          <div className="space-y-5">
            <TextField
              id="email"
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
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

          <SubmitButton>Sign In</SubmitButton>
        </form>

        <div className="my-6">
          <OrDivider />
        </div>
        <GoogleButton onClick={() => toast.info("Google sign in isn't connected yet.")}>
          Continue with Google
        </GoogleButton>

        <p className="mt-6 border-t border-ink/10 pt-6 text-center text-[14px] text-ink/60">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-brand hover:underline">
            Create an Account
          </Link>
        </p>
      </div>

      <div className="mt-auto pb-8">
        <LegalLinks />
      </div>
    </AuthLayout>
  );
}
