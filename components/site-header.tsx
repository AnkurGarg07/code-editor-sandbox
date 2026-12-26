import { Suspense } from "react";
import { auth } from "@/auth";
import { isLoggedIn } from "@/modules/auth/utils";
import { BrandLogo } from "@/components/brand-logo";
import { HeaderUserMenu } from "@/components/header-user-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { navLinks,routes } from "./HeroSection/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
    <>
    {/* <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <BrandLogo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="/auth/login#features" className="hover:text-foreground">
            Overview
          </a>
          <a href="/auth/login#stacks" className="hover:text-foreground">
            Tech stacks
          </a>
          <a href="/pricing" className="hover:text-foreground">
            Pricing
          </a>
          <a href="/docs" className="hover:text-foreground">
            Documentation
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
         <Suspense fallback={null}>
  <HeaderAuthState />
</Suspense>
          <a
            href="/docs"
            className="text-sm font-medium hover:text-primary hover:underline"
          >
            Help
          </a>
        </div>
      </div>
    </header> */}
    <header className="mx-auto max-w-340 bg-hero-background px-4 pt-5">
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-[40px] border border-zinc-400 py-3 pl-6 pr-3 dark:border-zinc-700">
        <BrandLogo />
        <ul className="order-last flex w-full flex-wrap gap-x-9 gap-y-2 text-[15px] font-medium lg:order-0 lg:w-auto">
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
    </header></>
  );
}
