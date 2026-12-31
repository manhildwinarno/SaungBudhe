"use client";

import Image from "next/image";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { useLenis } from "lenis/react";
import { headerData } from "@/lib/data";
import NavLink from "@/components/ui/navLink";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function Footer() {
  const lenis = useLenis();
  const pathname = usePathname();
  const router = useRouter();

  const tNav = useTranslations("navigation");
  const tContact = useTranslations("contact");
  const tFooter = useTranslations("footer");

  if (pathname.startsWith("/studio") || pathname.startsWith("/admin"))
    return null;

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string,
  ) => {
    e.preventDefault();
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
  return (
    <footer className="w-full bg-orange-300/50 dark:bg-red-950 min-h-46.25 flex flex-col lg:flex-row justify-center lg:justify-around items-center text-red-900 dark:text-white p-7 gap-3 font-semibold">
      <div className="hidden lg:flex flex-col justify-center max-w-52 gap-4">
        <Image
          src="/saungBudhe-logo.webp"
          alt="Logo Mie Gachoor"
          width={80}
          height={80}
        />
        <p>
          {tFooter.rich("title", {
            highlight: (chunks) => (
              <span className="text-orange-700 dark:text-orange-600">
                {chunks}
              </span>
            ),
          })}
        </p>
      </div>
      <div className="hidden lg:flex flex-col justify-center lg:self-start gap-3">
        <p>{tFooter("page")}</p>
        {headerData?.map((link) => (
          <NavLink
            key={tNav(`links.${link.key}`)}
            href={link?.href}
            title={tNav(`links.${link.key}`)}
            className="text-red-900/80 dark:text-gray-300"
            onHashClick={handleScroll}
          />
        ))}
      </div>
      <div className="flex flex-col justify-center items-center lg:items-start lg:self-start gap-2">
        <p>{tFooter("connect_title")}</p>
        <p>+628128121</p>
        <div className="flex items-center mt-1 mb-1 justify-between w-full lg:max-w-39">
          <FaInstagram className="text-2xl" />
          <FaTiktok className="text-2xl" />
          <FaWhatsapp className="text-2xl" />
        </div>
        <p>{tFooter("connect_message")}</p>
      </div>
      <div className="flex flex-col justify-center items-center lg:self-start lg:text-right gap-2">
        <div className="hidden lg:flex flex-col justify-center self-end gap-2">
          <p>{tFooter("open_hours")}</p>
          <p>{tContact("hours.days")}</p>
          <p>{tContact("hours.time")}</p>
          <p>{tContact("hours.closed")}</p>
        </div>
        <p className="block text-red-900/80 dark:text-gray-300 text-center lg:text-right">
          &copy; 2026 Mie Gachoor Saung Budhe. {tFooter("copyright")}
        </p>
      </div>
    </footer>
  );
}
