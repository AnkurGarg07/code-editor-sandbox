import Link from "next/link";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="grid h-8 w-8 grid-cols-2 gap-1 rounded-lg bg-foreground p-1.5">
        <span className="rounded-sm bg-background" />
        <span className="rounded-sm bg-background" />
        <span className="rounded-sm bg-background" />
        <span className="rounded-sm bg-background/40" />
      </span>
      <span className="text-lg font-bold tracking-tight">DevSpace</span>
    </Link>
  );
}
