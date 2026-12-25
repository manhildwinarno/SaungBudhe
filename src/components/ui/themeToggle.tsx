"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useLocale } from "next-intl";

export default function ThemeToggle() {
  const locale = useLocale();
  const [mounted, setMounted] = useState<boolean>(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  const isDark = theme === "dark";

  let switchLabel = "";

  if (locale === "id" && isDark) {
    switchLabel = "Ganti ke Mode Terang";
  } else if (locale === "en" && isDark) {
    switchLabel = "Switch to Light Mode";
  } else if (locale === "id" && !isDark) {
    switchLabel = "Ganti ke Mode Gelap";
  } else {
    switchLabel = "Switch to Dark Mode";
  }

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={switchLabel}
      className="p-1.5 rounded-full bg-white border border-red-900/75 dark:border-white hover:rotate-35 dark:bg-red-950 dark:hover:rotate-90 transition-all duration-300 cursor-pointer flex items-center justify-center"
    >
      {isDark ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5 text-red-900/75" />
      )}
    </button>
  );
}
