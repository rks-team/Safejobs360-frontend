import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Sparkles,
  Zap,
  Palette,
  ShieldCheck,
  BarChart3,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function LandingPage() {
  const features = [
    {
      icon: Zap,
      title: "Vite + TypeScript",
      description:
        "Lightning-fast development server with strict TypeScript typing and instant HMR.",
    },
    {
      icon: Palette,
      title: "Tailwind CSS + HSL Tokens",
      description:
        "Clean semantic design tokens with dark mode support right out of the box.",
    },
    {
      icon: Layers,
      title: "Accessible Radix Primitives",
      description:
        "Dialogs, accordions, tabs, drawers, and form controls built with accessibility standards.",
    },
    {
      icon: ShieldCheck,
      title: "TanStack Query & Router",
      description:
        "Modern server state management with React Query v5 and client-side routing.",
    },
    {
      icon: BarChart3,
      title: "Recharts Visualization",
      description:
        "Composable, responsive charts that adhere directly to your theme variables.",
    },
    {
      icon: Sparkles,
      title: "Sonner Toasts",
      description:
        "Clean, customizable notification toasts configured globally and ready to use.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-midnight py-24 text-white lg:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-gold/15 blur-[120px]"
        />
        <div className="container relative flex max-w-4xl flex-col items-center space-y-6 text-center">
          <Badge
            variant="outline"
            className="border-transparent bg-white/[0.06] text-gold-light ring-1 ring-white/10"
          >
            Production-Ready Template
          </Badge>
          <h1 className="font-display text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
            React Starter Boilerplate
          </h1>
          <div
            aria-hidden="true"
            className="h-[3px] w-16 rounded-full bg-gold"
          />
          <p className="max-w-2xl text-lg leading-relaxed text-white/75 lg:text-xl">
            A minimalist, high-performance base template for your next React
            application. Pre-configured with TypeScript, Tailwind CSS, Radix UI,
            React Query, and charts.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="group gap-2">
              <Link to="/components">
                Explore Components{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="gap-2 border-white text-white hover:bg-white hover:text-ink dark:hover:text-ink"
            >
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Code2 className="h-4 w-4" /> View Docs / Code
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="bg-background py-20 lg:py-28">
        <div className="container">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] lg:col-span-7 lg:text-[3.6rem]">
              Everything you need, nothing you don't
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-5">
              Zero bloat. Built strictly as an adaptable boilerplate for rapid
              project kickoffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="rounded-[32px] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <CardHeader>
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mb-5 h-12 w-12 fill-brand-hover/15 text-brand-hover dark:fill-gold-light/15 [&.lucide-chart-column]:fill-none dark:text-gold-light"
                    />
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verification Banner */}
      <section className="bg-card py-16 lg:py-20">
        <div className="container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-semibold leading-tight">
              Verify Template Integrity
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Test all interactive components, themes, dialogs, drawers, and
              charts in one place.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link to="/components">Test Components</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
