import * as React from "react";
import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";

type AuthLayoutProps = {
  /** Content of the navy side panel (hidden on small screens) */
  panel: React.ReactNode;
  children: React.ReactNode;
};

export function AuthLayout({ panel, children }: AuthLayoutProps) {
  // These pages are often opened from the bottom of a long page
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full bg-white text-ink">
      <aside className="hidden shrink-0 bg-midnight text-white lg:block lg:w-5/12 lg:max-w-[600px]">
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] min-h-[600px] flex-col justify-between px-10 pb-12 xl:px-14">
          <div className="my-auto">{panel}</div>
          <p className="text-[13px] text-white/50">Sodhani Academy of Fintech Enablers Ltd.</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col px-6">
        <Link
          to="/#featured"
          className="self-end pt-6 text-[14px] font-semibold text-ink/60 transition-colors hover:text-ink lg:pr-5"
        >
          ← Back to jobs
        </Link>
        {children}
      </div>

      <button
        type="button"
        aria-label="Open chat"
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-lg transition-colors hover:bg-brand-deep"
      >
        <MessageSquare className="h-6 w-6" strokeWidth={1.75} />
      </button>
    </div>
  );
}
