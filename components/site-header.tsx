import { Suspense } from "react";
import { logout } from "@/actions/auth";
import { auth } from "@/auth";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogOut } from "lucide-react";

async function HeaderAuthState() {
  const session = await auth();
  const user = session?.user;

  if (!user) {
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
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-foreground">
        Welcome, {user.name ?? user.email ?? "there"}
      </span>
      <form action={logout}>
        <button
          type="submit"
          aria-label="Log out"
          title="Log out"
          className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <LogOut className="size-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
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
          <Suspense
            fallback={
              <span
                aria-hidden="true"
                className="h-9 w-16 animate-pulse rounded-full bg-muted"
              />
            }
          >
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
    </header>
  );
}
