import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { LegalLinks } from "@/components/auth/AuthFields";
import { LoginForm } from "@/pages/Login";
import { RegisterForm } from "@/pages/Register";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Login", to: "/login" },
  { label: "Register", to: "/register" },
];

const benefits = [
  "Apply in minutes, with your details filled in for you",
  "Save jobs and come back to them later",
  "Keep every application in one place",
];

function Panel() {
  return (
    <>
      <div className="mb-7 h-[3px] w-14 bg-gold" />
      <p className="mb-9 text-balance font-display text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] xl:text-[48px]">
        One account for your whole job search
      </p>
      <ul className="space-y-5">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.12] text-gold-light">
              <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span className="text-[16px] leading-snug text-white/85">{benefit}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/** One page for both forms: /login opens on Login and /register opens on Register. */
export function LoginRegister() {
  const { pathname } = useLocation();
  // Shared, so an email typed in one form is still there in the other
  const [email, setEmail] = React.useState("");
  const isRegister = pathname.startsWith("/register");
  const Form = isRegister ? RegisterForm : LoginForm;

  return (
    <AuthLayout panel={<Panel />}>
      <div className="mx-auto w-full max-w-[480px] pb-10 pt-4">
        <nav
          aria-label="Login or register"
          className="mb-7 grid grid-cols-2 rounded-full bg-ice p-1"
        >
          {tabs.map(({ label, to }) => {
            const active = isRegister === (to === "/register");
            return (
              <Link
                key={to}
                to={to}
                replace
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full py-2.5 text-center text-[15px] font-semibold transition-colors",
                  active ? "bg-white text-ink shadow-sm" : "text-ink/65 hover:text-ink",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <Form email={email} onEmailChange={setEmail} />
      </div>

      <div className="mt-auto pb-8">
        <LegalLinks />
      </div>
    </AuthLayout>
  );
}
