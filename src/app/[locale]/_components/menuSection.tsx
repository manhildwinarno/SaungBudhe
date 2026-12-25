import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import MenuCard from "@/components/ui/menuCard";
import MotionWrapper from "@/components/provider/motionWrapper";
import { MenuItemsType } from "@/lib/menuItems";
import { getLocale, getTranslations } from "next-intl/server";
import { queryAllMenus } from "@/lib/queries";

export default async function MenuSection() {
  const t = await getTranslations("menu_section");
  const locale = await getLocale();
  const menus = await queryAllMenus(locale);

  return (
    <section
      id="menu"
      className="bg-linear-to-b from-orange-50 to-orange-50 dark:from-red-900 dark:to-red-800"
    >
      <div className="w-full min-h-146.5 md:min-h-163.75 flex justify-start items-start lg:items-center px-5 py-12 sm:px-12 sm:py-16 lg:p-20">
        <div className="flex flex-col gap-8 w-full">
          <h2 className="font-bold text-3xl sm:text-[40px] text-red-950 dark:text-white">
            {t.rich("title", {
              highlight: (chunks) => (
                <span className="text-orange-600">{chunks}</span>
              ),
            })}
          </h2>
          <MotionWrapper direction="right" duration={1}>
            <Carousel className="w-full" opts={{ align: "start", loop: true }}>
              <CarouselContent className="-ml-3 sm:-ml-4">
                {menus.slice(0, 5).map((item: MenuItemsType) => (
                  <CarouselItem
                    key={item.id}
                    className="pl-3 sm:pl-6 basis-[78%] sm:basis-1/2 lg:basis-1/4"
                  >
                    <MenuCard
                      id={item.id}
                      image={item.image}
                      name={item.name}
                      price={item.price}
                      description={item.description}
                      category={item.category}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="hidden lg:flex left-0 -translate-x-9 bg-white/10 hover:bg-white/20 border-0 text-red-950 dark:text-white" />
              <CarouselNext className="hidden lg:flex right-0 translate-x-9 bg-white/10 hover:bg-white/20 border-0 text-red-950 dark:text-white" />
            </Carousel>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
