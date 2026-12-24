import { Route } from "react-router-dom";
import { UserLayout } from "@/layouts/UserLayout";
import { AccountSettings } from "@/pages/user/AccountSettings";
import { MyApplications } from "@/pages/user/MyApplications";
import { MyProfile } from "@/pages/user/MyProfile";
import { SavedJobs } from "@/pages/user/SavedJobs";
import { UserDashboard } from "@/pages/user/UserDashboard";

// Add new user pages here. They get the user sidebar and top bar automatically.
export const userRoutes = (
  <Route element={<UserLayout />}>
    <Route path="/dashboard" element={<UserDashboard />} />
    <Route path="/my-applications" element={<MyApplications />} />
    <Route path="/saved-jobs" element={<SavedJobs />} />
    <Route path="/my-profile" element={<MyProfile />} />
    <Route path="/account-settings" element={<AccountSettings />} />
  </Route>
);
