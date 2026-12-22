export const publicRoutes = [
  "/",
  "/auth/login",
  "/register",
  "/forgot-password",
];

export const authRoutes = [
  "/auth/login",
  "/register",
];

export const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/settings",
];

export const apiAuthPrefix = "/api/auth";

export const DEFAULT_LOGIN_REDIRECT = "/";