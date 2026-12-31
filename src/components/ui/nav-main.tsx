"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export type AdminTab = "orders" | "messages";

export interface NavMainItem {
  key: AdminTab;
  title: string;
  icon: React.ReactNode;
  badge?: number;
}

export function NavMain({
  items,
  activeTab,
  onTabChange,
}: {
  items: NavMainItem[];
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-red-900/60 dark:text-orange-200/70">
        Menu Admin
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const isActive = activeTab === item.key;

            return (
              <SidebarMenuItem key={item.key}>
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={isActive}
                  onClick={() => onTabChange(item.key)}
                  className={cn(
                    "cursor-pointer transition-colors",
                    isActive
                      ? "bg-red-950 text-white hover:bg-red-900 hover:text-white dark:bg-orange-600 dark:text-white dark:hover:bg-orange-700"
                      : "text-red-950/80 hover:bg-orange-200/80 hover:text-red-950 dark:text-white/80 dark:hover:bg-red-900 dark:hover:text-white",
                  )}
                >
                  {item.icon}
                  <span>{item.title}</span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      className={cn(
                        "ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                        isActive
                          ? "bg-orange-600 text-white dark:bg-white dark:text-orange-600"
                          : "bg-orange-200 text-red-950 dark:bg-red-900 dark:text-orange-100",
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
