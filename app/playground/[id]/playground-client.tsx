"use client";

import { usePlayground } from "@/modules/playground/hooks/usePlayGround";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { TemplateFileTree } from "@/modules/playground/components/playground-explorer";
import { useState } from "react";
import type { TemplateFile } from "@/modules/playground/lib/path-to-json";

export default function PlaygroundClient({ id }: { id: string }) {
  const { playgroundData, templateData, isLoading, error } =
    usePlayground(id);
  const [activeFile, setActiveFile] = useState<TemplateFile | undefined>();

  return (
    <>
      {templateData && (
        <TemplateFileTree
          data={templateData}
          onFileSelect={(file) => setActiveFile(file)}
          selectedFile={activeFile}
          title="File Explorer"
          onAddFile={()=>{}}
          onAddFolder={()=>{}}
          onDeleteFile={()=>{}}
          onDeleteFolder={()=>{}}
          onRenameFile={()=>{}}
          onRenameFolder={()=>{}}
        />
      )}
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
        </header>

        <main className="flex flex-1 flex-col gap-2 p-4">
          <h1>{playgroundData?.name || "Playground"}</h1>
          <p>id: {id}</p>
          {isLoading && <p aria-live="polite">Loading playground...</p>}
          {error && <p role="alert">{error}</p>}
        </main>
      </SidebarInset>
    </>
  );
}
