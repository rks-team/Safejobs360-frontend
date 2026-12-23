import { Routes, Route, useLocation, useMatch } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { UserDashboard } from "@/pages/UserDashboard";
import { ComponentsShowcase } from "@/pages/ComponentsShowcase";
import { NotFound } from "@/pages/NotFound";
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

// Full-height pages that carry their own legal links instead of the footer
const pagesWithoutFooter = ["/login", "/register"];

export default function App() {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  // The dashboard has its own sidebar, top bar and footer line
  const isDashboard = useMatch("/dashboard") !== null;

  return (
    <div className="relative flex min-h-screen flex-col bg-background font-sans text-foreground">
      {!isDashboard && <Header />}
      <main className={cn("flex-1", !isDashboard && "pt-16")}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/components" element={<ComponentsShowcase />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDashboard && !pagesWithoutFooter.includes(pathname) && <Footer />}
      <Toaster
        theme={theme}
        position="top-right"
        richColors
        closeButton
        toastOptions={{ className: "font-sans !rounded-2xl" }}
      />
    </div>
  );
}
