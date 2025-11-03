import { Sidebar, SidebarProvider, SidebarInset, SidebarRail } from "@/components/ui/sidebar";
import { AppSidebarContent } from "./app-sidebar-content";
import { Header } from "./header";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
        <Sidebar>
            <AppSidebarContent />
            <SidebarRail />
        </Sidebar>
        <SidebarInset>
            <Header />
            <main className="flex-1 p-4 md:p-8 pt-6">
              {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
