import { Link } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="container flex min-h-[calc(100vh-16rem)] flex-col items-center justify-center text-center py-12">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ice text-brand-hover dark:bg-white/10 dark:text-gold-light mb-6">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl mb-4">
        404 - Page Not Found
      </h1>
      <p className="text-muted-foreground text-lg leading-relaxed max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button asChild className="gap-2">
        <Link to="/">
          <Home className="h-4 w-4" /> Back to Home
        </Link>
      </Button>
    </div>
  );
}
