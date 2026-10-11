"use client";

import { useMemo, useState } from "react";

import { popularProducts } from "@/constants/data/popularProducts";
import ProductFilters from "../ui/ProductFilters";
import MostPopularCard from "../ui/MostPopularCard";

export default function ProductsListSection() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Electrical");

  const filteredProducts = useMemo(() => {
    return popularProducts.filter((product) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchValue) ||
        product.subtitle.toLowerCase().includes(searchValue) ||
        product.description.toLowerCase().includes(searchValue);

      const matchesCategory =
        activeCategory === "All Electrical" ||
        product.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <section className="w-full bg-brand-white">
      {/* Search and Filters */}

      {/* Products */}
      <div className="w-full px-3 py-10 sm:px-5 sm:py-14 lg:px-8">
        {/* Top */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="caption uppercase tracking-[0.15em] text-brand-muted-green">
              Explore Collection
            </p>

            <h2 className="mt-2 heading-2 text-brand-green-dark">
              Our Products
            </h2>
          </div>

          <p className="body-sm hidden text-brand-muted-green sm:block">
            {filteredProducts.length} Products
          </p>
        </div>
        <ProductFilters
          onSearch={setSearch}
          onCategoryChange={setActiveCategory}
        />

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div
            className="
              grid
              grid-cols-2
              gap-3
              sm:grid-cols-3
              sm:gap-5
              lg:grid-cols-4
              xl:grid-cols-5
            "
          >
            {filteredProducts.map((product) => (
              <MostPopularCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div
            className="
              flex
              min-h-[250px]
              flex-col
              items-center
              justify-center
              rounded-xl
              border
              border-brand-border/50
              bg-brand-beige
              text-center
            "
          >
            <h3 className="text-lg font-semibold text-brand-green-dark">
              No products found
            </h3>

            <p className="mt-2 text-sm text-brand-muted-green">
              Try searching for something else.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
