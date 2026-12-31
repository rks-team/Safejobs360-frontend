export const BASE_URL = "http://localhost:5000/api";

export const AUTH = {
  register: "/auth/register",
  login: "/auth/login",
  me:"/auth/me",
};
export const JOBS ={
  all : "/jobs",
  admin: "/jobs/admin",
  one :(id:string)=>`/jobs/${id}`
}