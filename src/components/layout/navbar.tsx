"use client";

import Image from "next/image";
import { Squash as Hamburger } from "hamburger-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLenis } from "lenis/react";
import NavLink from "@/components/ui/navLink";
import { Link } from "@/i18n/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { headerData } from "@/lib/data";
import { buttonVariants } from "../ui/button";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import ThemeToggle from "@/components/ui/themeToggle";
import LanguageSwitcher from "../ui/languageSwitcher";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const lenis = useLenis();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("navigation");

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string,
  ) => {
    e.preventDefault();
    setIsOpen(false);

    if (pathname === "/") {
      if (target === "#home") {
        lenis?.scrollTo(0);
        window.history.pushState(null, "", "/");
        return;
      } else if (lenis) {
        lenis.scrollTo(target);
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      }
      window.history.pushState(null, "", target);
    } else {
      if (target === "#home") {
        router.push("/");
        return;
      } else {
        sessionStorage.setItem("scrollTarget", target);
        router.push("/", { scroll: false });
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  const handleNavigate = () => {
    setIsOpen(false);
  };

  if (pathname.startsWith("/studio")) return null;

  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <>
      <nav className="sticky top-0 z-10 w-full p-3 bg-orange-100 dark:bg-red-950">
        <div className="flex justify-between items-center">
          <Link href="/">
            <Image
              src="/logo-gachoor.webp"
              alt="Mie Gachoor logo"
              width={60}
              height={60}
              priority
            />
          </Link>
          <div className="flex justify-center items-center gap-7">
            <div className="hidden lg:flex gap-12 text-lg font-semibold">
              {headerData?.map((link) => {
                const isActive =
                  link.key === "home"
                    ? pathname === "/"
                    : pathname === link.href;

                return (
                  <NavLink
                    key={link?.key}
                    href={link?.href}
                    title={t(`links.${link.key}`)}
                    onHashClick={handleScroll}
                    className={`border-b-2 transition-colors duration-300 ${isActive ? "border-orange-600 text-orange-600" : "border-transparent text-red-900/75 dark:text-white hover:text-orange-600 dark:hover:text-orange-600 hover:border-orange-600/70"}`}
                  />
                );
              })}
            </div>
            <div className="flex justify-center items-center gap-2 sm:gap-4">
              <LanguageSwitcher />
              <ThemeToggle />
              <Link
                href="/cart"
                onClick={() => setIsOpen(false)}
                className={cn(
                  buttonVariants(),
                  "hidden lg:flex gap-4 bg-red-950 dark:bg-orange-600 text-xs text-white font-semibold p-5 hover:bg-red-900 dark:hover:bg-orange-700 relative",
                )}
              >
                <ShoppingCart /> {t("cta_button")}
                {mounted && totalItems > 0 && (
                  <span className="rounded-full h-5 w-5 bg-orange-600 dark:bg-white absolute -top-1.5 -right-1.5 justify-center items-center text-center flex text-white dark:text-orange-600 font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>

              <button
                className="lg:hidden text-red-950 dark:text-white"
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                aria-expanded={isOpen}
                aria-label="Menu button"
              >
                <Hamburger toggled={isOpen} toggle={setIsOpen} />
              </button>
            </div>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4 }}
            className=" backdrop-blur-xl fixed top-19 left-0 w-full h-[calc(100vh-76px)] z-50 lg:hidden bg-linear-to-b from-orange-100/95 to-orange-200/95 text-red-950 dark:from-red-950/90 dark:to-red-900/90 dark:text-white flex flex-col justify-center items-center gap-6"
          >
            {headerData?.map((link) => {
              const isActive =
                link.key === "home" ? pathname === "/" : pathname === link.href;

              return (
                <NavLink
                  key={link?.key}
                  href={link?.href}
                  className={`mx-auto text-2xl py-6 px-8 w-full text-center font-semibold ${isActive ? "text-orange-600" : "text-red-950 dark:text-white"}`}
                  title={t(`links.${link.key}`)}
                  onHashClick={handleScroll}
                  onNavigate={handleNavigate}
                />
              );
            })}

            <Link
              href="/cart"
              className={cn(
                buttonVariants(),
                "flex gap-4 bg-white dark:bg-orange-600 text-lg text-red-900/75 dark:text-white font-semibold py-6 px-8 rounded-full",
              )}
            >
              <ShoppingCart />
              {t("cta_button")}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
