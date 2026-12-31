import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routes } from "./data";

export function CtaFooter() {
  return (
    <footer className="rounded-t-[40px] bg-black px-6 pb-10 pt-20 text-center text-white dark:bg-zinc-900">
      <h2 className="mb-8 text-[clamp(40px,5vw,72px)] font-bold leading-none tracking-[-0.05em]">
        Pick a template.
        <br />
        Make it yours.
      </h2>
      <Button
        nativeButton={false}
        render={<Link href={routes.start} />}
        className="h-14 rounded-full bg-[#c6f24e] px-8 font-bold text-black hover:bg-[#b4e236]"
      >
        Start coding
      </Button>
      <p className="mt-16 text-sm text-zinc-400">
        DevSpace, the Vibecode Editor. Built with Next.js, Monaco and Ollama.
      </p>
    </footer>
  );
}