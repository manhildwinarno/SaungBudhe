"use client";

import { CartItem, useCartStore } from "@/store/useCartStore";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

type CartButtonProps = {
  item: Omit<CartItem, "cartKey" | "quantity">;
  className?: string;
};

export default function CartButton({ item, className }: CartButtonProps) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  function handleAddToCart() {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const t = useTranslations("menu_detail");

  return (
    <button type="button" className={className} onClick={handleAddToCart}>
      {added ? (
        t("added_to_cart")
      ) : (
        <>
          <ShoppingCart /> {t("cart_button")}
        </>
      )}
    </button>
  );
}
