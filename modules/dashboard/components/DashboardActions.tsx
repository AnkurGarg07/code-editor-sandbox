"use client"

import type { ComponentProps } from "react"

const base =
  "group flex  w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card text-left text-card-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

// A blank editor window being filled with code
function EditorArt() {
  return (
    <svg viewBox="0 0 320 220" className="h-30 w-auto max-w-full" fill="none" aria-hidden="true">
      <rect x="30" y="25" width="260" height="170" rx="14" className="fill-background stroke-blue-500/50" strokeWidth="2" />
      <path d="M30 58H290" className="stroke-blue-500/30" strokeWidth="2" />
      {[48, 64, 80].map((x) => (
        <circle key={x} cx={x} cy="42" r="4" className="fill-blue-500/60" />
      ))}
      <g strokeWidth="8" strokeLinecap="round">
        <path d="M52 84H112" className="stroke-blue-500" />
        <path d="M72 108H172" className="stroke-muted-foreground/40" />
        <path d="M72 132H142" className="stroke-blue-400" />
        <path d="M52 156H92" className="stroke-muted-foreground/40" />
      </g>
      <g className="transition-transform duration-300 [transform-box:fill-box] [transform-origin:center] group-hover:scale-110 motion-reduce:transform-none">
        <circle cx="260" cy="170" r="34" className="fill-blue-500" />
        <path d="M260 155V185M245 170H275" stroke="white" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

// An existing branch history being pulled in
function BranchArt() {
  return (
    <svg viewBox="0 0 320 220" className="h-30 w-auto max-w-full" fill="none" aria-hidden="true">
      <g strokeWidth="5" strokeLinecap="round">
        <path d="M40 150H280" className="stroke-muted-foreground/40" />
        <path d="M90 150C125 150 120 70 160 70H200C240 70 235 150 270 150" className="stroke-green-500" />
      </g>
      {[40, 90, 180, 280].map((x) => (
        <circle key={x} cx={x} cy="150" r="11" className="fill-card stroke-muted-foreground" strokeWidth="4" />
      ))}
      {[160, 205].map((x) => (
        <circle key={x} cx={x} cy="70" r="13" className="fill-green-500" />
      ))}
      <g className="transition-transform duration-300 group-hover:translate-y-2 motion-reduce:transform-none">
        <path d="M182 12V42M170 31L182 43L194 31" className="stroke-green-500" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export function AddNewButton(props: ComponentProps<"button">) {
  return (
    <button type="button" className={`${base} hover:border-blue-500`} {...props}>
      <span className="flex w-full flex-1 items-center justify-center bg-blue-500/10 p-6">
        <EditorArt />
      </span>
      <span className="flex flex-col gap-2 p-8">
        <span className="text-3xl font-semibold text-blue-500">Create from scratch</span>
        <span className="text-muted-foreground">
          Pick a template and start writing code in a new playground
        </span>
      </span>
    </button>
  )
}

export function AddRepoButton(props: ComponentProps<"button">) {
  return (
    <button type="button" className={`${base} hover:border-green-500`} {...props}>
      <span className="flex flex-col gap-2 p-8">
        <span className="text-3xl font-semibold text-green-500">Import a repository</span>
        <span className="text-muted-foreground">
          Bring in existing code from GitHub and keep working on it
        </span>
      </span>
      <span className="flex w-full flex-1 items-center justify-center bg-green-500/10 p-6">
        <BranchArt />
      </span>
    </button>
  )
}

export default function DashboardActions() {
  const handleAddNew = () => {
    // TODO: move your current "Add New" logic here
  }

  const handleAddRepo = () => {
    // TODO: move your current "Add Repo" logic here
  }

  return (
    <div className="grid w-full gap-6 p-6 md:grid-cols-2">
      <AddNewButton onClick={handleAddNew} />
      <AddRepoButton onClick={handleAddRepo} />
    </div>
  )
}