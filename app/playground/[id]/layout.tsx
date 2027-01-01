import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="dark playground-theme text-foreground h-svh min-h-0 overflow-hidden">
      {children}
    </SidebarProvider>
  );
}
