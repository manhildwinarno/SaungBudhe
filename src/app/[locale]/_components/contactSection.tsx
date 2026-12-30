import Image from "next/image";
import { MapPin } from "lucide-react";
import { GOOGLE_MAPS_URL, EMBED_URL, contactInfo } from "@/lib/data";
import MotionWrapper from "@/components/provider/motionWrapper";
import ContactForm from "@/components/ui/contactForm";
import { useTranslations } from "next-intl";

export default function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="bg-orange-300/50 dark:bg-red-950">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 lg:items-stretch">
          <div className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-auto lg:min-h-80 rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src={EMBED_URL}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("map_title")}
              className="absolute inset-0 w-full h-full border-0 block"
            />
          </div>

          <div className="flex flex-col justify-center gap-7 w-full">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-red-950 dark:text-white font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight">
                {t("visit")}
              </h2>
              <div className="relative w-16 h-16 shrink-0">
                <Image
                  src="/logo-gachoor.webp"
                  alt="Gachoor logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;

                return (
                  <MotionWrapper
                    duration={0.7}
                    key={i}
                    className="flex items-center gap-4"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-full bg-orange-100 dark:bg-orange-500 flex items-center justify-center">
                      <Icon
                        className="w-5 h-5 text-red-950 dark:text-white"
                        strokeWidth={2}
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      {"lineKeys" in item
                        ? item.lineKeys.map((key) => (
                            <p
                              key={key}
                              className="text-red-950 dark:text-white text-sm sm:text-base leading-relaxed"
                            >
                              {t(`hours.${key}`)}
                            </p>
                          ))
                        : item.lines.map((line, j) => (
                            <p
                              key={j}
                              className="text-red-950 dark:text-white text-sm sm:text-base leading-relaxed"
                            >
                              {line}
                            </p>
                          ))}
                    </div>
                  </MotionWrapper>
                );
              })}
            </div>

            <MotionWrapper duration={0.8} direction="up">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start bg-red-950 dark:bg-orange-500 hover:bg-red-900 dark:hover:bg-orange-400 active:bg-orange-600 transition-colors text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg"
              >
                <MapPin className="w-4 h-4" />
                {t("maps")}
              </a>
            </MotionWrapper>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
