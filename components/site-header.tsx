import { Suspense } from "react";
import { auth } from "@/auth";
import { isLoggedIn } from "@/modules/auth/utils";
import { BrandLogo } from "@/components/brand-logo";
import { HeaderUserMenu } from "@/components/header-user-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { navLinks } from "./HeroSection/data";
import Link from "next/link";

async function HeaderAuthState() {
  const session = await auth();
  const user = session?.user;

  if (!user || !(await isLoggedIn(session))) {
    return (
      <a
        href="/auth/login"
        className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Log in
      </a>
    );
  }

  return (
    <HeaderUserMenu
      image={user.image}
      name={user.name}
      email={user.email}
    />
  );
}

export function SiteHeader() {
  return (
    <header className="mx-auto flex h-20 w-full max-w-340 items-center bg-hero-background px-4">
      <nav className="flex w-full items-center justify-between gap-4 rounded-[40px] border border-zinc-400 px-4 py-3 dark:border-zinc-700">
        <BrandLogo />
        <ul className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="hover:underline">{link.label}</Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Suspense fallback={null}>
            <HeaderAuthState />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
