"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TemplateId = "REACT" | "NEXTJS" | "EXPRESS" | "HONO" | "VUE" | "ANGULAR";

type Technology = {
  id: TemplateId;
  name: string;
  type: "Frontend" | "Backend" | "Full stack";
  description: string;
  color: string;
};

const technologies: Technology[] = [
  { id: "REACT", name: "React", type: "Frontend", description: "Build user interfaces from reusable components.", color: "bg-[#b9e3ff]" },
  { id: "NEXTJS", name: "Next.js", type: "Full stack", description: "React framework with routing, server rendering and API routes.", color: "bg-[#c6f24e]" },
  { id: "EXPRESS", name: "Express", type: "Backend", description: "Minimal Node.js framework for APIs and servers.", color: "bg-[#f4bd74]" },
  { id: "HONO", name: "Hono", type: "Backend", description: "Small, fast web framework built on web standards.", color: "bg-[#ff8f6b]" },
  { id: "VUE", name: "Vue", type: "Frontend", description: "Approachable framework for reactive interfaces.", color: "bg-[#a9c2ab]" },
  { id: "ANGULAR", name: "Angular", type: "Frontend", description: "TypeScript framework for large, structured apps.", color: "bg-[#c3b5ff]" },
];

function TechCard({ tech, onSelect }: { tech: Technology; onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect} className="flex flex-col gap-2 rounded-2xl border-2 border-black p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_5px_0_0_#000] dark:border-zinc-600">
      <span className="flex items-center justify-between gap-2">
        <span className="text-lg font-bold">{tech.name}</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium text-black ${tech.color}`}>{tech.type}</span>
      </span>
      <span className="text-sm text-muted-foreground">{tech.description}</span>
    </button>
  );
}

type PickerProps = { open: boolean; onClose: () => void; onSelect: (tech: Technology) => void };

function TechnologyDialog({ open, onClose, onSelect }: PickerProps) {
  const [query, setQuery] = useState("");
  const results = technologies.filter((t) =>
    `${t.name} ${t.type} ${t.description}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto rounded-3xl sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Choose your technology</DialogTitle>
          <DialogDescription>Pick the template for your new playground.</DialogDescription>
        </DialogHeader>
        <Input
          autoFocus
          type="search"
          aria-label="Search technologies"
          placeholder="Search React, backend, API…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {results.map((tech) => (
            <TechCard key={tech.id} tech={tech} onSelect={() => onSelect(tech)} />
          ))}
        </div>
        {results.length === 0 && (
          <p className="py-6 text-center text-sm text-muted-foreground">No match for “{query}”. Try “frontend” or “backend”.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

export type NewProject = { name: string; description: string; template: TemplateId };

type DetailsProps = {
  tech: Technology | null;
  open: boolean;
  onBack: () => void;
  onClose: () => void;
  onInitialize: (project: NewProject) => void | Promise<void>;
};

function DetailsDialog({ tech, open, onBack, onClose, onInitialize }: DetailsProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!tech || !name.trim()) return;
    setPending(true);
    setError("");
    try {
      await onInitialize({ name: name.trim(), description: description.trim(), template: tech.id });
      onClose();
    } catch {
      setError("The project wasn’t created. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !pending && onClose()}>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Name your project</DialogTitle>
          <DialogDescription>{tech?.name} · {tech?.type}</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project-name">Project name</Label>
            <Input id="project-name" autoFocus required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} placeholder="my-awesome-app" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="project-description">Description (optional)</Label>
            <Textarea id="project-description" maxLength={240} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What are you building?" />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-between gap-3">
            <Button type="button" variant="outline" onClick={onBack} disabled={pending} className="rounded-full">Back</Button>
            <Button type="submit" disabled={pending || !name.trim()} className="rounded-full px-6 font-bold">
              {pending ? "Initializing…" : "Initialize Project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type ModalProps = { open: boolean; onClose: () => void; onInitialize: (p: NewProject) => void | Promise<void> };

export function TemplateSelectingModal(props: ModalProps) {
  // Mounted only while open, so every new run starts with empty fields
  return props.open ? <Steps {...props} /> : null;
}

function Steps({ onClose, onInitialize }: ModalProps) {
  const [tech, setTech] = useState<Technology | null>(null);
  const [step, setStep] = useState<"pick" | "details">("pick");

  return (
    <>
      <TechnologyDialog open={step === "pick"} onClose={onClose} onSelect={(t) => { setTech(t); setStep("details"); }} />
      <DetailsDialog tech={tech} open={step === "details"} onBack={() => setStep("pick")} onClose={onClose} onInitialize={onInitialize} />
    </>
  );
}