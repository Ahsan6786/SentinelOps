import { Sidebar, SidebarProvider, SidebarInset, SidebarRail } from "@/components/ui/sidebar";
import { AppSidebarContent } from "./app-sidebar-content";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
        <Sidebar collapsible="icon" variant="sidebar" side="left">
            <AppSidebarContent />
            <SidebarRail />
        </Sidebar>
        <SidebarInset className="min-h-[100svh]">
            {children}
        </SidebarInset>
    </SidebarProvider>
  );
}
