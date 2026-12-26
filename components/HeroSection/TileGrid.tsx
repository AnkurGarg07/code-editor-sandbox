import { Tile } from "./Tile";
import { tiles } from "./data";

function CornerLabels({ left, right }: { left: string; right: string }) {
  return (
    <div className="hidden justify-between py-2.5 text-sm md:flex">
      <span>■ {left}</span>
      <span>{right} ■</span>
    </div>
  );
}

export function TileGrid() {
  return (
    <section id="stacks" aria-label="Supported stacks and editor shortcuts" className="border-y border-zinc-300 py-12 dark:border-zinc-800">
      <div className="mx-auto max-w-[1136px] px-4">
        <CornerLabels left="Editor" right="Terminal" />
        <div className="grid auto-rows-[84px] grid-cols-4 border border-zinc-300 md:auto-rows-[142px] md:grid-cols-8 dark:border-zinc-800">
          {tiles.map((tile, i) => (
            <Tile key={i} {...tile} />
          ))}
        </div>
        <CornerLabels left="AI chat" right="Live preview" />
      </div>
    </section>
  );
}