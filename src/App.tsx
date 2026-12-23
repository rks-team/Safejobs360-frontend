import { Routes, Route } from "react-router-dom";
import { PublicLayout } from "@/layouts/PublicLayout";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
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
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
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
