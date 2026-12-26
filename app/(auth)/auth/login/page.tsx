import { loginWithGoogle, loginWithGitHub } from "@/modules/auth/actions/auth";
import { BrandLogo } from "@/components/brand-logo";

const stacks = [
  { name: "Next.js", detail: "React framework" },
  { name: "React", detail: "Frontend library" },
  { name: "Node.js", detail: "Backend runtime" },
  { name: "Python", detail: "Python environment" },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4 6l6.5 5c3.8-3.5 6.1-8.6 6.1-14.7Z"/>
      <path d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.5-5c-1.8 1.2-4.1 1.9-7 1.9-5.3 0-9.8-3.6-11.4-8.4l-6.7 5.1C9.3 39.5 16.1 44 24 44Z"/>
      <path d="M12.6 27.7a12 12 0 0 1 0-7.4l-6.7-5.1a20 20 0 0 0 0 17.6l6.7-5.1Z"/>
      <path d="M24 12.2c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.2 29.5 4 24 4 16.1 4 9.3 8.5 5.9 15.2l6.7 5.1c1.6-4.8 6.1-8.1 11.4-8.1Z"/>
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.75-.24.75-.53v-2.08c-3.06.67-3.71-1.3-3.71-1.3-.5-1.27-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.44-.27-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.96-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.04 1.13a10.6 10.6 0 0 1 5.54 0c2.11-1.43 3.04-1.13 3.04-1.13.6 1.51.22 2.63.11 2.91.7.78 1.13 1.76 1.13 2.96 0 4.23-2.58 5.16-5.04 5.43.4.34.74.99.74 2v3.1c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z"/>
    </svg>
  );
}

function EditorPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl shadow-foreground/10 ring-1 ring-border">
      <div className="flex h-11 items-center justify-between border-b border-border px-4 text-xs">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
        </div>
        <span className="text-muted-foreground">cloud-workspace / editor</span>
        <span className="text-primary">● Connected</span>
      </div>

      <div className="flex">
        <aside className="hidden w-40 shrink-0 space-y-1 border-r border-border p-3 sm:block">
          {["Projects", "Environments", "Templates", "Settings"].map((item) => (
            <div
              key={item}
              className={`rounded-md px-3 py-2 text-xs ${
                item === "Templates"
                  ? "bg-accent font-medium text-accent-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {item}
            </div>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <h3 className="mb-4 text-base font-semibold text-foreground">Choose your environment</h3>

          <div className="grid grid-cols-2 gap-3">
            {stacks.map((stack, i) => (
              <div
                key={stack.name}
                className={`flex items-center gap-3 rounded-xl border p-3 ${
                  i === 0 ? "border-primary/50 bg-primary/5" : "border-border"
                }`}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-bold text-primary"
                >
                  {stack.name[0]}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{stack.name}</p>
                  <p className="truncate text-[11px] text-muted-foreground">{stack.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-border bg-muted">
            <p className="border-b border-border px-4 py-2 text-xs text-muted-foreground">package.json</p>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-muted-foreground">
              {"{\n"}
              {[
                ["name", "my-project"],
                ["framework", "next.js"],
                ["runtime", "node-22"],
              ].map(([key, value], i) => (
                <span key={key}>
                  {"  "}
                  <span className="text-primary">&quot;{key}&quot;</span>:{" "}
                  <span className="text-secondary-foreground">&quot;{value}&quot;</span>
                  {i < 2 ? ",\n" : "\n"}
                </span>
              ))}
              {"}"}
            </pre>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">Ready to create workspace</span>
            <span className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
              Create workspace
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  const button = `flex h-12 w-full items-center justify-center gap-3 rounded-full px-5 text-sm font-medium transition-colors ${focus}`;

  return (
    <main className="flex flex-1 flex-col bg-hero-background text-foreground">
      <section
        id="features"
        className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-12 lg:grid-cols-[2fr_3fr] lg:gap-16"
      >
        <div className="mx-auto w-full max-w-sm lg:mx-0">
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Code from anywhere.
          </h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            Your own cloud development environment. Choose a tech stack, launch your
            workspace and start building.
          </p>

          <div className="mt-8 space-y-3">
            <form action={loginWithGitHub}>
              <button type="submit" className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}>
                <GithubIcon />
                Continue with GitHub
              </button>
            </form>
            <form action={loginWithGoogle}>
              <button type="submit" className={`${button} border border-input bg-background hover:bg-accent hover:text-accent-foreground`}>
                <GoogleIcon />
                Continue with Google
              </button>
            </form>
          </div>

          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            By continuing, you agree to our{" "}
            <a href="/terms" className="underline underline-offset-2">Terms of Service</a>{" "}
            and{" "}
            <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
          </p>
        </div>

        <div id="stacks" className="min-w-0">
          <EditorPreview />
          <p className="mt-4 text-center text-xs text-muted-foreground">
            One workspace for multiple technology stacks
          </p>
        </div>
      </section>

      <footer className="border-t border-border bg-hero-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <BrandLogo />
          <p>Your code. Your environment. Anywhere.</p>
          <span>© 2026 DevSpace</span>
        </div>
      </footer>
    </main>
  );
}