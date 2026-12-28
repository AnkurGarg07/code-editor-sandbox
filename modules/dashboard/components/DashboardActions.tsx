"use client"
import { useState } from "react";
import { CtaCard } from "./CtaCard"
import { TemplateSelectingModal } from "./TemplateSelectingModal";
import { ImportRepositoryDialog } from "./ImportRepositoryDialog";
import type { projectData } from "../types";
import { useRouter } from "next/navigation";
import { createPlaygroundForCurrentUser } from "../actions";
import { toast } from "sonner";

const tiles = [
  ["React", "bg-[#b9e3ff] rounded-xl"], ["Next", "bg-white rounded-full"], ["Vue", "bg-[#a9c2ab] rounded-t-full"], ["Hono", "bg-[#ff8f6b] rounded-xl"],
  ["Express", "bg-[#f4bd74] rounded-br-[32px]"], ["Angular", "bg-[#c3b5ff] rounded-xl"], ["{ }", "bg-white rounded-xl"],
];

export function CreateArt() {
  return (
    <span className="grid grid-cols-4 gap-2 font-mono text-xs">
      {tiles.map(([label, style]) => (
        <span key={label} className={`flex size-16 items-center justify-center ${style}`}>{label}</span>
      ))}
      <span className="flex size-16 items-center justify-center rounded-xl bg-black text-3xl text-[#c6f24e] transition-transform group-hover:rotate-90 motion-reduce:transition-none">+</span>
    </span>
  );
}

export function ImportArt() {
  return (
    <span className="flex items-center">
      <span className="flex items-center transition-transform duration-300 group-hover:translate-x-3 motion-reduce:transition-none">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex items-center">
            <span className="size-6 rounded-full border-4 border-black bg-white" />
            <span className="h-1 w-6 bg-black" />
          </span>
        ))}
      </span>
      <span className="z-10 grid grid-cols-2 gap-2 rounded-3xl bg-black p-4">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="flex size-8 items-center justify-center rounded-full bg-white">
            <span className="size-3 rounded-full bg-black transition-transform group-hover:-translate-x-2" />
          </span>
        ))}
      </span>
    </span>
  );
}
export const base =
  "group flex  w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card text-left text-card-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

// A blank editor window being filled with code


export default function DashboardActions() {
   const [isModalOpen, setIsModalOpen] = useState(false)
   const [isImportDialogOpen, setIsImportDialogOpen] = useState(false)
   const router=useRouter()
 
  const handleAddNew = () => setIsModalOpen(true)

  const handleInitialize = async (project:projectData) => {
    try{
       const res=await createPlaygroundForCurrentUser(project)
       toast.success("Playground created successfully")
       router.push(`/playground/${res.id}`)
       router.refresh()

    }
    catch(err){
      console.error("Error creating playground:", err)
      toast.error("Failed to create playground")
      throw err
    }  
  }
 
  const handleAddRepo = () => {
    setIsImportDialogOpen(true)
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-6 p-6 lg:grid-cols-2">
       <CtaCard title="Create from scratch" text="Pick a template and start coding in a new playground." hotkey="N" color="bg-[#c6f24e]" art={<CreateArt />} onClick={handleAddNew} />
      <CtaCard title="Import a repository" text="Bring in code from GitHub and keep working on it." hotkey="I" color="bg-[#c3b5ff]" art={<ImportArt />} onClick={handleAddRepo} />
      <TemplateSelectingModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onInitialize={handleInitialize}
      />
      {isImportDialogOpen && (
        <ImportRepositoryDialog
          open={isImportDialogOpen}
          onClose={() => setIsImportDialogOpen(false)}
        />
      )}
    </div>
  )
}