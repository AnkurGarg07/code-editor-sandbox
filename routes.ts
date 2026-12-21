export const publicRoutes = [
  "/",
  "/login",
  "/register",
  "/forgot-password",
];

export const authRoutes = [
  "/login",
  "/register",
];

export const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/settings",
];

export const apiAuthPrefix = "/api/auth";

export const DEFAULT_LOGIN_REDIRECT = "/dashboard";