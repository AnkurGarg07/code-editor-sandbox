"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  HiOutlineCodeBracket,
  HiOutlineCog6Tooth,
  HiOutlineFolderPlus,
  HiOutlineHome,
  HiOutlineListBullet,
  HiOutlinePlus,
  HiOutlineSquares2X2,
} from "react-icons/hi2"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import technologyIconMap from "@/lib/iconMap"

interface PlaygroundData {
  id: string
  name: string
  template: string
  starred: boolean
}

const mainLinks = [
  { href: "/", label: "Home", icon: HiOutlineHome },
  { href: "/dashboard", label: "Dashboard", icon: HiOutlineSquares2X2 },
]

function PlaygroundMenu({ playgrounds }: { playgrounds: PlaygroundData[] }) {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {playgrounds.map((playground) => {
        const Icon = technologyIconMap[playground.template] ?? HiOutlineCodeBracket
        const href = `/playground/${playground.id}`

        return (
          <SidebarMenuItem key={playground.id}>
            <SidebarMenuButton
              render={<Link href={href} />}
              isActive={pathname === href}
              tooltip={playground.name}
            >
              <Icon aria-hidden="true" />
              <span>{playground.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

export function DashboardSidebar({
  initialPlaygroundData,
}: {
  initialPlaygroundData: PlaygroundData[]
}) {
  const pathname = usePathname()
  const starredPlaygrounds = initialPlaygroundData.filter((p) => p.starred)

  return (
    <Sidebar
      variant="inset"
      collapsible="icon"
      // Keeps the fixed sidebar below the 4rem navbar
      style={{ top: "4rem", height: "calc(100svh - 4rem)" }}
    >
      <SidebarHeader>
        <SidebarTrigger />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {mainLinks.map(({ href, label, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  render={<Link href={href} />}
                  isActive={pathname === href}
                  tooltip={label}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Starred</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Add starred playground">
            <HiOutlinePlus aria-hidden="true" />
          </SidebarGroupAction>
          <SidebarGroupContent>
            {starredPlaygrounds.length === 0 ? (
              <SidebarGroupLabel>No starred playgrounds</SidebarGroupLabel>
            ) : (
              <PlaygroundMenu playgrounds={starredPlaygrounds} />
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Recent</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Create new playground">
            <HiOutlineFolderPlus aria-hidden="true" />
          </SidebarGroupAction>
          <SidebarGroupContent>
            {initialPlaygroundData.length === 0 ? (
              <SidebarGroupLabel>Create your first playground</SidebarGroupLabel>
            ) : (
              <PlaygroundMenu playgrounds={initialPlaygroundData} />
            )}
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/playgrounds" />}
                  isActive={pathname === "/playgrounds"}
                  tooltip="View all playgrounds"
                >
                  <HiOutlineListBullet aria-hidden="true" />
                  <span>View all playgrounds</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/settings" />}
              isActive={pathname === "/settings"}
              tooltip="Settings"
            >
              <HiOutlineCog6Tooth aria-hidden="true" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}