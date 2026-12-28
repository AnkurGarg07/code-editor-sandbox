import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { getAllPlaygroundsForCurrentUser } from "@/modules/dashboard/actions"
import { DashboardSidebar } from "@/modules/dashboard/components/DashboardSidebar"

async function DashboardSidebarContent() {
  const playgrounds = await getAllPlaygroundsForCurrentUser()

  const sidebarData = playgrounds.map(({ id, name, template }) => ({
    id,
    name,
    template,
    starred: false, // TODO: use the real starred value from your database
  }))

  return <DashboardSidebar initialPlaygroundData={sidebarData} />
}

function DashboardSidebarFallback() {
  return (
    <Sidebar
      variant="inset"
      collapsible="icon"
      style={{ top: "5rem", height: "calc(100svh - 5rem)" }}
      aria-hidden="true"
    >
      <SidebarHeader>
        <Skeleton className="h-8 w-8" />
      </SidebarHeader>
      <SidebarContent className="gap-4 p-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-24" />
      </SidebarContent>
    </Sidebar>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider
      className="has-data-[variant=inset]:bg-hero-background"
      style={{ minHeight: "calc(100svh - 5rem)" }}
    >
      <Suspense fallback={<DashboardSidebarFallback />}>
        <DashboardSidebarContent />
      </Suspense>
      <SidebarInset className="m-0 min-w-0 bg-hero-background">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}