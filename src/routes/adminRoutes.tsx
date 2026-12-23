import { Route } from "react-router-dom";
import { AdminLayout } from "@/layouts/AdminLayout";
import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import { adminPaths } from "@/routes/adminPaths";

// Add new admin pages here. They get the admin sidebar and top bar automatically.
export const adminRoutes = (
  <Route element={<AdminLayout />}>
    <Route path={adminPaths.overview} element={<AdminDashboard />} />
  </Route>
);
