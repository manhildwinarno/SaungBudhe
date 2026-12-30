"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useTransition } from "react";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const nextLocale = locale === "id" ? "en" : "id";
  const switchLabel =
    locale === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  const handleSwitch = () => {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      disabled={isPending}
      aria-label={`${locale.toUpperCase()} — ${switchLabel}`}
      title={`${locale.toUpperCase()} — ${switchLabel}`}
      className="h-9 px-3 rounded-full flex items-center justify-center gap-1.5 bg-white text-red-900/80 border border-red-900/75 hover:border-orange-600 hover:text-orange-600 dark:bg-red-950 dark:text-white dark:border-white dark:hover:border-orange-500 dark:hover:text-orange-400 text-xs font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Globe className="w-4 h-4 shrink-0" />
      <span>{locale}</span>
    </button>
  );
}
