import { Route } from "react-router-dom";
import { UserLayout } from "@/layouts/UserLayout";
import { UserDashboard } from "@/pages/user/UserDashboard";

// Add new user pages here. They get the user sidebar and top bar automatically.
export const userRoutes = (
  <Route element={<UserLayout />}>
    <Route path="/dashboard" element={<UserDashboard />} />
  </Route>
);
