import { cn } from "@/lib/utils";

type Props = {
  title: string;
  text: string;
  hotkey: string;
  color: string;
  art: React.ReactNode;
  onClick?: () => void;
};

export function CtaCard({ title, text, hotkey, color, art, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-keyshortcuts={hotkey}
      className={cn(
        "group flex w-full flex-col overflow-hidden rounded-3xl border-2 border-black text-left text-black shadow-[0_8px_0_0_#000] transition-all",
        "hover:-translate-y-0.5 hover:shadow-[0_10px_0_0_#000] active:translate-y-2 active:shadow-none",
        "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-violet-500",
        "dark:border-white dark:shadow-[0_8px_0_0_#71717a]",
        color
      )}
    >
      <span aria-hidden="true" className="flex h-48 w-full items-center justify-center">{art}</span>
      <span className="flex w-full flex-1 items-end justify-between gap-4 border-t-2 border-black bg-white p-6">
        <span>
          <span className="block text-2xl font-bold tracking-tight md:text-3xl">{title}</span>
          <span className="mt-2 block text-sm text-zinc-600">{text}</span>
        </span>
        <kbd className="rounded-md border border-black/30 px-2.5 py-1 font-mono text-xs">{hotkey}</kbd>
      </span>
    </button>
  );
}