"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import ThemeToggle from "@/components/ui/themeToggle";

export function SiteHeader({ title }: { title: string }) {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b border-red-950/10 bg-orange-100/80 backdrop-blur-sm transition-[width,height] ease-linear dark:border-white/10 dark:bg-red-950/80">
      <div className="flex w-full items-center gap-2 px-4 lg:px-6">
        <SidebarTrigger className="-ml-1 text-red-950 hover:bg-orange-200 dark:text-white dark:hover:bg-red-900" />
        <Separator
          orientation="vertical"
          className="mx-1 h-4 bg-red-950/20 dark:bg-white/20 data-vertical:self-auto"
        />
        <h1 className="text-base font-bold text-red-950 dark:text-white">
          {title}
        </h1>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
