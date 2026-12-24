import { Route } from "react-router-dom";
import { AdminLayout } from "@/layouts/AdminLayout";
import { AddJob } from "@/pages/admin/AddJob";
import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import { ManageApplications } from "@/pages/admin/ManageApplications";
import { ManageJob } from "@/pages/admin/ManageJob";
import { ManageJobs } from "@/pages/admin/ManageJobs";
import { ManageUsers } from "@/pages/admin/ManageUsers";
import { adminPaths } from "@/routes/adminPaths";

// Add new admin pages here. They get the admin sidebar and top bar automatically.
export const adminRoutes = (
  <Route element={<AdminLayout />}>
    <Route path={adminPaths.overview} element={<AdminDashboard />} />
    <Route path={adminPaths.jobs} element={<ManageJobs />} />
    <Route path={adminPaths.addJob} element={<AddJob />} />
    <Route path={adminPaths.job} element={<ManageJob />} />
    <Route path={adminPaths.applications} element={<ManageApplications />} />
    <Route path={adminPaths.users} element={<ManageUsers />} />
  </Route>
);
