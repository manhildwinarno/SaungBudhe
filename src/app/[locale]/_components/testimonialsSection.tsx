import MotionWrapper from "@/components/provider/motionWrapper";
import TestimonialCard from "@/components/ui/testimonialCard";
import { queryTestimonials } from "@/lib/queries";
import { TestimonialsType } from "@/lib/testimonials";
import { getLocale, getTranslations } from "next-intl/server";

export default async function TestimonialsSection() {
  const t = await getTranslations("testimonials");
  const locale = await getLocale();
  const testimonials = await queryTestimonials(locale);
  return (
    <section
      id="testimonials"
      className="bg-linear-to-b from-orange-50 to-orange-200 dark:from-red-800 dark:to-red-900"
    >
      <MotionWrapper className="w-full min-h-130 p-8 sm:p-16 md:p-18 lg:p-22">
        <h2 className="text-3xl text-red-950 dark:text-white font-bold mb-8 md:mb-12 lg:mb-16">
          {t("title")}
        </h2>
        <div className="flex flex-col gap-8 md:gap-8 md:grid md:grid-cols-2 md:place-items-center lg:flex lg:flex-row">
          {testimonials.map((item: TestimonialsType) => (
            <TestimonialCard
              key={item.id}
              id={item.id}
              name={item.name}
              menuName={item.menuName}
              rating={item.rating}
              review={item.review}
            />
          ))}
        </div>
      </MotionWrapper>
    </section>
  );
}
