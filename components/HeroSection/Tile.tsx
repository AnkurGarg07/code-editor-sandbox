import { cn } from "@/lib/utils";
import type { TileData } from "./data";

export function Tile({ label, color, shape }: TileData) {
  return (
    <div className={cn("flex items-center justify-center text-center font-mono text-sm md:text-xl", color, shape)}>
      {label}
    </div>
  );
}