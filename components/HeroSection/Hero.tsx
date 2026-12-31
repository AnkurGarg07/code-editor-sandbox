import Link from "next/link";
import { Suspense } from "react";
import { isLoggedIn } from "@/modules/auth/utils";
import { routes } from "./data";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-8 bg-hero-background px-6 pb-14 pt-20 md:px-10">
      <h1 className="text-[clamp(52px,7.6vw,110px)] font-bold leading-[0.95] tracking-[-0.055em]">
        Open a tab.
        <br />
        Start coding.
      </h1>
      <div className="max-w-md space-y-6">
        <p className="text-xl leading-snug tracking-tight md:text-[23px]">
          A web IDE with an editor, terminal and AI chat. Your app runs in the
          browser, and local Ollama models help you write it.
        </p>
        <div className="flex flex-wrap gap-3">
          <Suspense
            fallback={
              <span
                aria-hidden="true"
                className="inline-flex h-12 w-40 rounded-full bg-primary/30"
              />
            }
          >
            <HeroCta />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

async function HeroCta() {
  const loggedIn = await isLoggedIn();

  return (
    <Link
      href={loggedIn ? routes.start : routes.signIn}
      className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
    >
      Start coding
    </Link>
  );
}