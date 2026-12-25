import { Flame } from "lucide-react";
import { useTranslations } from "next-intl";
import { Dispatch, SetStateAction } from "react";

interface Props {
  spiceLevel: number;
  handleSpiceLevel: Dispatch<SetStateAction<number>>;
  hoveredLevel: number;
  setHoveredLevel: Dispatch<SetStateAction<number>>;
}

export default function SpiceOrder({
  spiceLevel,
  handleSpiceLevel,
  hoveredLevel,
  setHoveredLevel,
}: Props) {
  const displayLevel = hoveredLevel > 0 ? hoveredLevel : spiceLevel;

  const t = useTranslations("menu_detail");

  return (
    <>
      <div className="">
        {Array.from({ length: 5 }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${t("aria_spice_order")} ${index + 1}`}
            onClick={() => handleSpiceLevel(index + 1)}
            onMouseEnter={() => setHoveredLevel(index + 1)}
            onMouseLeave={() => setHoveredLevel(0)}
          >
            <Flame
              size={28}
              className={`transition-colors duration-300 ${
                index < displayLevel
                  ? "fill-red-800 text-red-800"
                  : "text-orange-200 dark:text-white/40"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
