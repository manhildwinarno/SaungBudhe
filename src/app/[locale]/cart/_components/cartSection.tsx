"use client";

import MotionWrapper from "@/components/provider/motionWrapper";
import OtherMenusCard from "../../menu/[menuId]/_components/otherMenus";
import { MenuItemsType } from "@/lib/menuItems";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useSyncExternalStore } from "react";
import { cn, formatRupiah } from "@/lib/utils";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { useTranslations } from "next-intl";

const PHONE_NUMBER = "6281319814263";
const MAX_QTY = 10;

export default function CartSection({
  allMenus,
}: {
  allMenus: MenuItemsType[];
}) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const orderLines = items.map((item, idx) => {
    const spiceText = item.spiceLevel
      ? ` (Level Pedas: ${item.spiceLevel})`
      : "";
    const subtotal = formatRupiah(Number(item.price) * item.quantity);
    return `${idx + 1}. ${item.name}${spiceText} x${item.quantity} — ${subtotal}`;
  });
  const waMessage = [
    "Halo, saya ingin memesan:",
    "",
    ...orderLines,
    "",
    `Total: ${formatRupiah(totalPrice)}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const hasItems = mounted && items.length > 0;

  const t = useTranslations("cart");

  return (
    <section className="flex flex-col justify-center items-center bg-orange-300/50 dark:bg-red-900 min-h-200 px-4 sm:px-8 md:px-16 lg:px-24 py-10 sm:py-14 gap-6 md:gap-10">
      <h2 className="text-3xl sm:text-4xl font-bold self-start text-red-950 dark:text-white">
        {t("title")}
      </h2>

      <MotionWrapper className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 items-start w-full">
        <div className="flex flex-col gap-4 sm:gap-6 p-4 sm:p-6 bg-orange-100 dark:bg-orange-600 rounded-2xl">
          {!mounted ? (
            <div className="py-12 text-center text-red-950/70 dark:text-white/80">
              {t("loading")}
            </div>
          ) : hasItems ? (
            items.map((item) => (
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-red-950/15 dark:border-white/20 last:border-b-0 last:pb-0"
                key={item.cartKey}
              >
                <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 80px, 96px"
                      className="object-cover rounded-xl"
                    />
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <p className="font-semibold text-base sm:text-lg text-red-950 dark:text-white wrap-break-word">
                      {item.name}
                    </p>
                    {item.spiceLevel ? (
                      <p className="text-sm text-red-900/80 dark:text-orange-100 font-medium">
                        {`${t("spice_level")} ${item.spiceLevel}`}
                      </p>
                    ) : null}
                    <p className="font-bold text-base sm:hidden text-red-950 dark:text-white mt-1">
                      {formatRupiah(Number(item.price) * item.quantity)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0">
                  <p className="hidden sm:block font-semibold text-lg text-red-950 dark:text-white">
                    {formatRupiah(Number(item.price) * item.quantity)}
                  </p>
                  <div className="flex items-center gap-3 ml-auto sm:ml-0">
                    <button
                      type="button"
                      aria-label={`${t("aria_delete_button")} ${item.name}`}
                      onClick={() => removeItem(item.cartKey)}
                      className="p-2 rounded-full text-red-950 dark:text-white hover:bg-red-950/10 dark:hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>

                    <div className="flex items-center rounded-full border border-red-950/25 dark:border-white/50 gap-3 py-1 px-2 text-red-950 dark:text-white">
                      <button
                        type="button"
                        aria-label={t("aria_minus_button")}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item.cartKey, item.quantity - 1)
                        }
                        className="p-1 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="min-w-5 text-center font-semibold text-sm sm:text-base">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={t("aria_plus_button")}
                        disabled={item.quantity >= MAX_QTY}
                        onClick={() =>
                          updateQuantity(item.cartKey, item.quantity + 1)
                        }
                        className="p-1 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center text-center gap-4 py-12 px-4 text-red-950 dark:text-white">
              <ShoppingBag className="w-12 h-12 opacity-60" />
              <div className="space-y-1">
                <p className="font-bold text-lg sm:text-xl">
                  {t("empty_cart")}
                </p>
                <p className="text-sm sm:text-base opacity-80">
                  {t("empty_cart_description")}
                </p>
              </div>
              <Link
                href="/menu"
                className={cn(
                  buttonVariants(),
                  "rounded-full bg-red-950 hover:bg-red-900 text-white font-semibold px-6 py-3",
                )}
              >
                {t("cta_menu_button")}
              </Link>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24 rounded-2xl p-6 bg-orange-100 dark:bg-orange-600 flex flex-col gap-5 text-red-950 dark:text-white">
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold text-xl">{t("summary_header")}</h3>
            <div className="flex justify-between items-center text-base">
              <p>Total</p>
              <p className="font-bold text-lg">
                {hasItems ? formatRupiah(totalPrice) : "-"}
              </p>
            </div>
          </div>

          {hasItems ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants(),
                "w-full bg-red-950 hover:bg-red-900 active:bg-red-800 transition-colors duration-300 text-white font-semibold text-sm py-5 cursor-pointer border-none rounded-full",
              )}
            >
              {t("wa_cta_button")}
            </a>
          ) : (
            <button
              type="button"
              disabled
              className={cn(
                buttonVariants(),
                "w-full bg-red-950/40 text-white font-semibold text-sm py-5 border-none rounded-full cursor-not-allowed",
              )}
            >
              {t("wa_cta_button")}
            </button>
          )}
        </div>
      </MotionWrapper>

      <OtherMenusCard currentId="" menus={allMenus} />
    </section>
  );
}
