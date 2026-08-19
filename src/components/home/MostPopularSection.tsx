"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import MostPopularCard from "../ui/MostPopularCard";
import { popularProducts } from "@/constants/data/popularProducts";

export default function MostPopularSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollProducts = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 280;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full overflow-hidden py-12 sm:py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="caption uppercase tracking-[0.15em] text-brand-muted-green">
              Curated Collection
            </p>

            <h2 className="mt-2 heading-2 text-brand-green-dark">
              Most Popular
            </h2>
          </div>

          {/* Mobile Navigation */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollProducts("left")}
              aria-label="Previous products"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-brand-border
                bg-brand-white
                text-brand-green-dark
                transition
                hover:bg-brand-green
                hover:text-white
              "
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => scrollProducts("right")}
              aria-label="Next products"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-brand-border
                bg-brand-white
                text-brand-green-dark
                transition
                hover:bg-brand-green
                hover:text-white
              "
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Products */}
        <div
          ref={scrollRef}
          className="
            no-scrollbar

            flex
            gap-4
            overflow-x-auto
            scroll-smooth

            lg:grid
            lg:grid-cols-5
            lg:gap-5
            lg:overflow-visible
          "
        >
          {popularProducts.map((product) => (
            <div
              key={product.id}
              className="
                w-[260px]
                shrink-0

                sm:w-[280px]

                lg:w-auto
                lg:min-w-0
              "
            >
              <MostPopularCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
