import MotionWrapper from "@/components/provider/motionWrapper";
import SpiceGauge from "@/components/ui/spiceGauge";
import { details } from "@/lib/data";
import { useTranslations } from "next-intl";

export default function AboutUsSection() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      className="bg-linear-to-b from-orange-200 to-orange-300/50 dark:from-red-900 dark:to-red-950 py-12 lg:py-0"
    >
      <MotionWrapper
        direction="none"
        duration={1}
        className="hidden lg:block relative w-full max-w-6xl mx-auto aspect-16/7"
      >
        <img
          src="/about-image.webp"
          alt="Mie Hotplate Gachoor"
          className="w-full h-full object-contain"
          loading="lazy"
        />

        {details.map((item) => (
          <MotionWrapper
            duration={0.8}
            key={item.key}
            className={item.position}
          >
            <h3 className="text-red-950 dark:text-white font-bold text-[clamp(0.75rem,1.8vw,1.5rem)] leading-tight">
              {t(`${item.key}.title`)}
            </h3>
            <p className="text-red-900 dark:text-white/70 text-[clamp(0.6rem,1.2vw,1rem)] mt-1 leading-snug">
              {t(`${item.key}.description`)}
            </p>
          </MotionWrapper>
        ))}
      </MotionWrapper>

      <div className="block lg:hidden w-full px-6 md:px-12 max-w-4xl mx-auto">
        <img
          src="/about-image-2.webp"
          alt="Mie Hotplate Gachoor"
          className="block mx-auto rounded-[3rem] w-72 md:w-96 object-cover mb-12 shadow-lg"
          loading="lazy"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12">
          {details.map((item) => (
            <MotionWrapper
              duration={0.8}
              key={item.key}
              className="flex items-start gap-4"
            >
              <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-900 dark:bg-orange-600 mt-2 shrink-0" />
              <div>
                <h3 className="text-red-950 dark:text-white font-bold text-xl md:text-2xl leading-tight">
                  {t(`${item.key}.title`)}
                </h3>
                <p className="text-red-950 dark:text-white/80 text-sm md:text-base mt-2 leading-relaxed">
                  {t(`${item.key}.description`)}
                </p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
      <MotionWrapper className="flex justify-center max-w-6xl mx-auto w-full py-12 md:py-16 lg:py-24">
        <SpiceGauge />
      </MotionWrapper>
    </section>
  );
}
