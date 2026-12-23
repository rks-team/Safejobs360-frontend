import { Routes, Route, useLocation } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { ComponentsShowcase } from "@/pages/ComponentsShowcase";
import { NotFound } from "@/pages/NotFound";
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

// Full-height pages that carry their own legal links instead of the footer
const pagesWithoutFooter = ["/login", "/register"];

export default function App() {
  const { theme } = useTheme();
  const { pathname } = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Header />
      <main className="flex-1 pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/components" element={<ComponentsShowcase />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!pagesWithoutFooter.includes(pathname) && <Footer />}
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
