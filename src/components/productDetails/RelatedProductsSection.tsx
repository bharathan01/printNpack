"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import MostPopularCard from "../ui/MostPopularCard";
import { popularProducts } from "@/constants/data/popularProducts";

export default function RelatedProductsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollProducts = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 300;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full  py-12 sm:py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="caption uppercase tracking-[0.15em] text-brand-muted-green">
              Explore More
            </p>

            <h2 className="mt-2 heading-2 sm:text-[36px] text-brand-green-dark">
              Related Products
            </h2>
          </div>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => scrollProducts("left")}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-brand-border
                bg-brand-white
                text-brand-green-dark
                transition-all
                duration-200
                hover:bg-brand-green
                hover:text-brand-white
              "
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              aria-label="Next products"
              onClick={() => scrollProducts("right")}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-brand-border
                bg-brand-green
                text-brand-white
                transition-all
                duration-200
                hover:bg-brand-green-dark
              "
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal Product Scroll */}
        <div
          ref={scrollRef}
          className="
            flex
            w-full
            gap-4
            overflow-x-auto
            scroll-smooth
            pb-3
            no-scrollbar
            sm:gap-5
          "
        >
          {popularProducts.map((product) => (
            <div
              key={product.id}
              className="
                w-[230px]
                shrink-0
                sm:w-[250px]
                lg:w-[260px]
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
