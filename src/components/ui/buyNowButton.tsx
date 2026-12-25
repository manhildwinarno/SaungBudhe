"use client";

import { useTranslations } from "next-intl";
import { Button } from "./button";

interface BuyButtonProps {
  itemName?: string;
  className?: string;
  spiceLevel?: number;
}

export default function BuyNowButton({
  itemName,
  className = "",
  spiceLevel,
}: BuyButtonProps) {
  const t = useTranslations("menu_detail");
  const phoneNumber = 6281319814263;
  const baseMessage = t("wa_message", { itemName: itemName ?? "" });
  const message = spiceLevel
    ? `${baseMessage}${t("wa_spice", { spiceLevel })}`
    : baseMessage;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Button className={className}>
      <a
        href={whatsappUrl}
        target="_blank"
        className="w-full"
        rel="noopener noreferrer"
      >
        {t("buy_button")}
      </a>
    </Button>
  );
}
