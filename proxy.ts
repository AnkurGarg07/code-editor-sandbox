export { auth as proxy } from "@/auth"
import NextAuth from "next-auth";
import authConfig from "./auth.config";

import {
  publicRoutes,
  authRoutes,
  apiAuthPrefix,
  DEFAULT_LOGIN_REDIRECT,
  protectedRoutes,
} from "./routes";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;

  const isLoggedIn = !!req.auth;

  const isApiAuthRoute =
    nextUrl.pathname.startsWith(apiAuthPrefix);

  const isPublicRoute = publicRoutes.includes(
    nextUrl.pathname
  );

  const isAuthRoute = authRoutes.includes(
    nextUrl.pathname
  );

  const isProtectedRoute = protectedRoutes.some(
    (route) =>
      nextUrl.pathname === route ||
      nextUrl.pathname.startsWith(`${route}/`)
  );

  // Allow Auth.js API routes
  if (isApiAuthRoute) {
    return;
  }

  // Redirect authenticated users away from login/register
  if (isAuthRoute && isLoggedIn) {
    return Response.redirect(
      new URL(DEFAULT_LOGIN_REDIRECT, nextUrl)
    );
  }

  // Redirect unauthenticated users
  if (isProtectedRoute && !isLoggedIn) {
    const callbackUrl = encodeURIComponent(
      nextUrl.pathname + nextUrl.search
    );

    return Response.redirect(
      new URL(`/login?callbackUrl=${callbackUrl}`, nextUrl)
    );
  }

  return;
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};