// Admin URLs, shared by the sidebar, the routes and links inside admin pages
export const adminPaths = {
  overview: "/admin",
  jobs: "/admin/jobs",
  addJob: "/admin/jobs/new",
  job: "/admin/jobs/:jobId",
  applications: "/admin/applications",
  users: "/admin/users",
};

/** The page for one job: view, edit and update */
export const getJobPath = (id: number) => `${adminPaths.jobs}/${id}`;
