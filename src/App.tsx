import { Routes, Route } from "react-router-dom";
import { PublicLayout } from "@/layouts/PublicLayout";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { FindJobs } from "@/pages/FindJobs";
import { Home } from "@/pages/Home";
import { JobDetails } from "@/pages/JobDetails";
import { LoginRegister } from "@/pages/LoginRegister";
import { ComponentsShowcase } from "@/pages/ComponentsShowcase";
import { NotFound } from "@/pages/NotFound";
import { adminRoutes } from "@/routes/adminRoutes";
import { userRoutes } from "@/routes/userRoutes";
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className="relative flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/find-jobs" element={<FindJobs />} />
          <Route path="/find-jobs/:id" element={<JobDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/register" element={<LoginRegister />} />
          <Route path="/components" element={<ComponentsShowcase />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {userRoutes}
        {adminRoutes}
      </Routes>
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
