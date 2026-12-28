"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function RouteAwareSiteHeader({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/playground" || pathname.startsWith("/playground/")) {
    return null;
  }

  return children;
}
