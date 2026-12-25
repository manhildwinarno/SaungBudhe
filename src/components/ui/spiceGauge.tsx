"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

export default function SpiceGauge() {
  const [hoverLevel, setHoverLevel] = useState(0);
  const t = useTranslations("about.spice_gauge");

  const colors = [
    "bg-green-500",
    "bg-yellow-400",
    "bg-orange-500",
    "bg-red-500",
    "bg-red-700",
  ];
  const levelKeys = ["none", "mild", "medium", "hot", "extreme"] as const;

  return (
    <div className="flex flex-col justify-center items-center">
      <div
        className="flex justify-center w-xs sm:w-lg md:w-xl lg:w-3xl h-10"
        onMouseLeave={() => setHoverLevel(0)}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <button
            type="button"
            aria-label={t(`levels.${levelKeys[index]}`)}
            onFocus={() => setHoverLevel(index + 1)}
            onBlur={() => setHoverLevel(0)}
            key={index}
            onMouseEnter={() => setHoverLevel(index + 1)}
            onClick={() => setHoverLevel(index + 1)}
            className={`w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 focus-visible:z-10 ${index === 0 ? "rounded-l-2xl" : ""} ${index === 4 ? "rounded-r-2xl" : ""} ${index < hoverLevel ? colors[index] : "bg-gray-500"}`}
          />
        ))}
      </div>
      <p className="text-red-950 dark:text-white text-xl font-semibold mt-4">
        {hoverLevel > 0 ? t(`levels.${levelKeys[hoverLevel - 1]}`) : t("hint")}
      </p>
    </div>
  );
}
