"use client";

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Home, LayoutDashboard, ShieldAlert, FileText, Settings, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/threat-detection", label: "Threat Detection", icon: ShieldAlert },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/admin", label: "Admin Panel", icon: Settings },
];

export function AppSidebarContent() {
  const pathname = usePathname();
  const { isMobile, toggleSidebar } = useSidebar();

  return (
    <>
      <SidebarHeader className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Logo />
        </div>
        <div className="group-data-[collapsible=icon]:hidden">
            <SidebarTrigger asChild>
                <Button variant="ghost" size="icon" className="md:flex hidden" />
            </SidebarTrigger>
            {isMobile && <Button variant="ghost" size="icon" onClick={toggleSidebar}><PanelLeft /></Button>}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <div className="flex items-center gap-2">
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
