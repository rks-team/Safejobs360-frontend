# React Starter Template

A production-ready, reusable React starter boilerplate built with TypeScript, Vite, Tailwind CSS v3, Radix UI, TanStack Query, Recharts, and Sonner.

Designed as a base starter for future projects—clone/copy it, remove sample pages, and immediately start development without repeatedly configuring routing, theme providers, UI primitives, or tooling.

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS v3 + `tailwindcss-animate` (HSL semantic tokens)
- **Routing**: React Router DOM v7
- **Server State**: `@tanstack/react-query` v5
- **UI Primitives**: Radix UI (`dialog`, `accordion`, `checkbox`, `switch`, `tabs`, `slot`, `tooltip`) & Vaul (`drawer`)
- **Utility**: `class-variance-authority`, `clsx`, `tailwind-merge`
- **Charts**: Recharts
- **Notifications**: Sonner
- **Icons**: Lucide React

## Project Structure

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Responsive navbar with theme toggle & mobile menu
│   │   └── Footer.tsx           # Clean reusable footer
│   ├── ui/                      # Reusable headless/styled UI primitives
│   │   ├── button.tsx           # CVA button with asChild slot support
│   │   ├── accordion.tsx        # Radix accordion
│   │   ├── checkbox.tsx         # Radix checkbox
│   │   ├── dialog.tsx           # Radix dialog modal
│   │   ├── drawer.tsx           # Vaul bottom sheet drawer
│   │   ├── card.tsx             # Card primitive
│   │   ├── badge.tsx            # CVA badge
│   │   ├── input.tsx            # Input control
│   │   ├── switch.tsx           # Radix switch
│   │   ├── tabs.tsx             # Radix tabs
│   │   └── chart.tsx            # Recharts responsive wrapper with HSL tokens
│   └── theme-provider.tsx       # Dark / Light / System theme context
├── pages/
│   ├── LandingPage.tsx          # Base landing / introduction
│   ├── ComponentsShowcase.tsx   # Interactive UI component test page
│   └── NotFound.tsx             # 404 fallback page
├── lib/
│   └── utils.ts                 # `cn()` utility
├── App.tsx                      # App root with routes and layout
├── main.tsx                     # Entry point (QueryClient, ThemeProvider, Router)
└── index.css                    # Semantic HSL theme variables & Tailwind layers
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Features

- **Path Aliases**: `@/*` configured in TypeScript (`tsconfig.app.json`) and Vite (`vite.config.ts`).
- **Dark Mode**: Fully supports Light, Dark, and System modes with semantic HSL variables.
- **Component Playground**: Visit `/components` to test every UI component and interaction.
