"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface Props {
  id: string | number;
  className: string;
}

export default function DetailButton({ className, id }: Props) {
  const t = useTranslations("menu_section");

  return (
    <Link
      href={`/menu/${id}`}
      className={cn("inline-flex items-center justify-center", className)}
      rel="noopener noreferrer"
    >
      {t("detail_button")}
    </Link>
  );
}
