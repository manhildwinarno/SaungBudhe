"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeftIcon, MailIcon, ShoppingBagIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import {
  NavMain,
  type AdminTab,
  type NavMainItem,
} from "@/components/ui/nav-main";
import { NavUser } from "@/components/ui/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar({
  activeTab,
  onTabChange,
  ordersCount = 0,
  messagesCount = 0,
  userEmail = "admin@saungbudhe.com",
  onLogout,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  ordersCount?: number;
  messagesCount?: number;
  userEmail?: string;
  onLogout?: () => void;
}) {
  const navItems: NavMainItem[] = [
    {
      key: "orders",
      title: "Pesanan",
      icon: <ShoppingBagIcon />,
      badge: ordersCount,
    },
    {
      key: "messages",
      title: "Pesan Kontak",
      icon: <MailIcon />,
      badge: messagesCount,
    },
  ];

  return (
    <Sidebar
      collapsible="offcanvas"
      className="border-r border-red-950/10 bg-orange-100 text-red-950 dark:border-white/10 dark:bg-red-950 dark:text-white **:data-[sidebar=sidebar]:bg-orange-100 dark:**:data-[sidebar=sidebar]:bg-red-950"
      {...props}
    >
      <SidebarHeader className="border-b border-red-950/10 dark:border-white/10">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="hover:bg-orange-200/70 dark:hover:bg-red-900"
              render={<Link href="/admin" />}
            >
              <Image
                src="/saungBudhe-logo.webp"
                alt="Saung Budhe logo"
                width={36}
                height={36}
                className="rounded-lg object-contain shrink-0"
              />
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-base font-bold text-red-950 dark:text-white">
                  Saung Budhe
                </span>
                <span className="truncate text-xs text-red-900/70 dark:text-orange-200/80">
                  Admin Dashboard
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain
          items={navItems}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />

        <SidebarGroup className="mt-auto">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Kembali ke Website"
                className="text-red-950/80 hover:bg-orange-200/80 hover:text-red-950 dark:text-white/80 dark:hover:bg-red-900 dark:hover:text-white"
                render={<Link href="/" />}
              >
                <ArrowLeftIcon />
                <span>Kembali ke Website</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-red-950/10 dark:border-white/10">
        <NavUser
          user={{ name: "Admin", email: userEmail }}
          onLogout={onLogout}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
