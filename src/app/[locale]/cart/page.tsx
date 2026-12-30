import { getLocale } from "next-intl/server";
import { queryAllMenus } from "@/lib/queries";
import CartSection from "./_components/cartSection";

export default async function Cart() {
  const locale = await getLocale();
  const allMenus = await queryAllMenus(locale);

  return <CartSection allMenus={allMenus} />;
}
