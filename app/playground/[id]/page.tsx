import { Suspense } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import PlaygroundClient from "./playground-client";

export default function PlaygroundPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <TooltipProvider>
      <Suspense
        fallback={<div className="flex min-h-screen flex-1" aria-busy="true" />}
      >
        <PlaygroundContent params={params} />
      </Suspense>
    </TooltipProvider>
  );
}

async function PlaygroundContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <PlaygroundClient id={id} />;
}
