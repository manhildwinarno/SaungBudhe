"use client";

import { SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";

interface Props {
  searchQuery: string;
  handleSearchQuery: (value: string) => void;
}

export default function MenuSearchBar({
  searchQuery,
  handleSearchQuery,
}: Props) {
  const t = useTranslations("menu_search_bar");
  return (
    <div className="relative max-w-2xl w-full flex justify-center items-center">
      <input
        placeholder={t("input_placeholder")}
        className="text-black bg-white font-semibold rounded-full border-none outline-0 pl-5 py-2 focus:outline-4 w-full shadow shadow-black/60"
        value={searchQuery}
        onChange={(e) => handleSearchQuery(e.target.value)}
      />
      <button
        aria-label={t("aria_label")}
        className="absolute right-1 top-1/2 -translate-y-1/2 bg-white flex justify-center items-center pr-3 py-2 rounded-r-full rounded-l-none border-none outline-0"
      >
        <SearchIcon className="text-black" />
      </button>
    </div>
  );
}
