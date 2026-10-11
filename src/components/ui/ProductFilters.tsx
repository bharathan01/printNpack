"use client";

import { categories } from "@/constants/data/products";
import { Search } from "lucide-react";
import { useState } from "react";

interface ProductFiltersProps {
  onSearch?: (value: string) => void;
  onCategoryChange?: (category: string) => void;
}

export default function ProductFilters({
  onSearch,
  onCategoryChange,
}: ProductFiltersProps) {
  const [activeCategory, setActiveCategory] = useState("All Electrical");

  const [search, setSearch] = useState("");

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    onCategoryChange?.(category);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setSearch(value);
    onSearch?.(value);
  };

  return (
    <section className="w-full pb-10 ">
      <div
        className="
      mx-auto
      flex
      w-full
      flex-col
      gap-4
      lg:flex-row
      lg:items-center
      lg:justify-between
    "
      >
        {/* Category Filters */}
        <div className="relative min-w-0 lg:flex-1">
          <div
            className="
          flex
          w-full
          gap-2
          overflow-x-auto
          pb-1
          no-scrollbar
        "
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`
                shrink-0
                rounded-full
                border
                px-4
                py-2
                text-[14px]
                font-medium
                transition-all
                duration-200
                sm:px-5

                ${
                  isActive
                    ? `
                      border-brand-green
                      bg-brand-green
                      text-brand-white
                    `
                    : `
                      border-brand-border
                      bg-transparent
                      text-brand-muted-green
                      hover:border-brand-green
                      hover:text-brand-green
                    `
                }
              `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Bar - Right Side */}
        <div className="relative w-full lg:w-[280px] xl:w-[340px]">
          <Search
            size={18}
            className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-brand-muted-green
        "
          />

          <input
            type="search"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search products..."
            className="
          h-11
          w-full
          rounded-full
          border
          border-brand-border
          bg-brand-white
          py-3
          pl-11
          pr-5
          text-[14px]
          text-brand-green-dark
          outline-none
          transition
          placeholder:text-brand-muted-green
          focus:border-brand-green
          focus:ring-2
          focus:ring-brand-green/10
        "
          />
        </div>
      </div>
    </section>
  );
}
