"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("error");
  useEffect(() => {
    console.error(t("error_console"), error);
  }, [error, t]);

  return (
    <div className="min-h-screen w-full bg-orange-100 dark:bg-red-950 flex justify-center items-center flex-col gap-y-8">
      <h1 className="text-red-950 dark:text-white text-center px-4 text-2xl sm:text-3xl lg:text-4xl font-bold">
        {t("title")}
      </h1>
      <p className="text-red-950 dark:text-white text-center px-4 text-sm sm:text-base lg:text-lg max-w-xl">
        {error?.message || t("error_message")}
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          className="rounded-lg bg-red-950 dark:bg-orange-600 px-6 py-3 text-white font-bold hover:bg-red-900 dark:hover:bg-orange-700 transition-colors duration-300"
          onClick={reset}
          type="button"
        >
          {t("cta_try_button")}
        </button>
        <Link
          className="rounded-lg bg-red-950 dark:bg-orange-600 px-6 py-3 text-white font-bold hover:bg-red-900 dark:hover:bg-orange-700 transition-colors duration-300"
          href="/"
        >
          {t("cta_back_button")}
        </Link>
      </div>
    </div>
  );
}
