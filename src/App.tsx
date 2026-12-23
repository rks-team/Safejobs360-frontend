import { Routes, Route, matchPath, useLocation } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { ComponentsShowcase } from "@/pages/ComponentsShowcase";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { NotFound } from "@/pages/NotFound";
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

// Full-height pages that carry their own legal links instead of the footer
const pagesWithoutFooter = ["/login", "/register"];

export default function App() {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  // The admin dashboard has its own sidebar, top bar and footer
  const isAdmin = matchPath("/admin", pathname) !== null;

  return (
    <div className="relative flex min-h-screen flex-col bg-background font-sans text-foreground">
      {!isAdmin && <Header />}
      <main className={isAdmin ? "flex-1" : "flex-1 pt-16"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/components" element={<ComponentsShowcase />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdmin && !pagesWithoutFooter.includes(pathname) && <Footer />}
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
