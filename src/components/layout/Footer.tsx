import { Link } from "react-router-dom";
import { Globe, Mail, Phone } from "lucide-react";
import { SafeLogo } from "@/components/layout/Header";

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Find Jobs", to: "/find-jobs" },
      { label: "About Us", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Job seekers",
    links: [
      { label: "Create your profile", to: "/register" },
      { label: "Browse categories", to: "/#categories" },
      { label: "Featured openings", to: "/#featured" },
    ],
  },
];

const contacts = [
  { icon: Mail, label: "info@safefintech.in", href: "mailto:info@safefintech.in" },
  { icon: Phone, label: "+91 92516 67818", href: "tel:+919251667818" },
  { icon: Phone, label: "+91 90570 90999", href: "tel:+919057090999" },
  { icon: Globe, label: "safefintech.in", href: "https://safefintech.in" },
];

const columnTitle =
  "mb-4 font-display text-[16px] font-semibold tracking-[-0.02em] text-gold-light";

export function Footer() {
  return (
    <footer id="footer" className="w-full bg-ink pb-10 pt-20 text-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[100px]">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                <SafeLogo className="h-[30px]" />
              </div>
              <span aria-hidden="true" className="h-6 w-px bg-white/20" />
              <span className="font-display text-[22px] font-semibold leading-none tracking-[-0.02em]">
                Jobs<span className="text-gold-light">360</span>
              </span>
            </div>
            <p className="max-w-[380px] text-[15px] leading-[1.6] text-white/70">
              SafeJobs360 is the careers platform of Sodhani Academy of Fintech Enablers Ltd.,
              connecting job seekers with roles in banking, broking, insurance and accounts.
            </p>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h2 className={columnTitle}>{group.title}</h2>
              <ul className="space-y-3 text-[14px] text-white/75">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h2 className={columnTitle}>Contact</h2>
            <ul className="space-y-3 text-[14px] text-white/75">
              {contacts.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-white/50" strokeWidth={1.75} />
                  <a
                    href={href}
                    {...(href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-[13px] text-white/60 sm:flex-row">
          <span>© 2026 Sodhani Academy of Fintech Enablers Ltd.</span>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
