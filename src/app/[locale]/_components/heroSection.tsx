"use client";

import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { useLenis } from "lenis/react";
import MotionWrapper from "@/components/provider/motionWrapper";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  const lenis = useLenis();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo("#menu");
    } else {
      document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
    }
    window.history.pushState(null, "", "#menu");
  };

  const t = useTranslations("hero");

  return (
    <section
      id="home"
      className="bg-linear-to-b from-orange-100 to-orange-50 dark:from-red-950 dark:to-red-900"
    >
      <div className="relative w-full min-h-146.5 md:min-h-182.5 flex justify-start items-start lg:items-center px-7 py-30 lg:p-20">
        <div className="absolute right-0 top-0 h-full w-1/2 md:w-[55%] lg:w-1/2 hidden lg:block opacity-60">
          <Image
            src="/hero-image.webp"
            alt="Mie Hotplate Gachoor"
            fill
            quality={90}
            sizes="50vw"
            className="object-contain object-top-right"
          />
        </div>
        <div className="absolute inset-0 w-full lg:hidden opacity-30">
          <Image
            src="/menu/mie-gachoor-keju.webp"
            alt="Mie Hotplate Gachoor"
            fill
            quality={80}
            priority
            fetchPriority="high"
            className="object-cover object-center"
          />
        </div>
        <MotionWrapper
          duration={1}
          className="flex flex-col justify-center gap-5 z-1"
        >
          <div className="flex flex-col gap-3 md:max-w-2xl lg:max-w-xl">
            <h1 className="text-[40px] font-extrabold text-red-950 dark:text-white leading-tight">
              {t.rich("title", {
                highlight: (chunks) => (
                  <span className="text-orange-600">{chunks}</span>
                ),
              })}
            </h1>
            <p className="text-lg lg:text-xl font-medium text-red-900 dark:text-white md:pr-16 lg:pr-20">
              {t("subtitle")}
            </p>
          </div>
          <a
            href="#menu"
            onClick={handleScroll}
            className={cn(
              buttonVariants(),
              "bg-red-950 dark:bg-orange-700 p-5 w-full sm:w-36 md:w-56 lg:w-64 rounded-2xl font-medium lg:text-lg hover:bg-red-900 dark:hover:bg-orange-700 text-white",
            )}
          >
            {t("cta_button")}
          </a>
        </MotionWrapper>
      </div>
    </section>
  );
}
