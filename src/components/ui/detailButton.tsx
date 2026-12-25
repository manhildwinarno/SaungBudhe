"use client";

import { Link } from "@/i18n/navigation";
import { Button } from "./button";
import { useTranslations } from "next-intl";

interface Props {
  id: string | number;
  className: string;
}

export default function DetailButton({ className, id }: Props) {
  const t = useTranslations("menu_section");

  return (
    <Button className={className}>
      <Link href={`/menu/${id}`} className="w-full" rel="noopener noreferrer">
        {t("detail_button")}
      </Link>
    </Button>
  );
}
