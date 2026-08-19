"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

import type { ProductListItem } from "@/types/client/page";

interface ProductListCardProps {
  product: ProductListItem;
}

export default function ProductListCard({ product }: ProductListCardProps) {
  return (
    <article
      className="
        group
        relative
        flex
        min-h-[180px]
        overflow-hidden
        rounded-[18px]
        border
        border-brand-border/70
        bg-brand-white
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Full height image */}
      <div
        className="
          relative
          w-[42%]
          shrink-0
          overflow-hidden
          bg-brand-beige
          sm:w-[38%]
        "
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />
      </div>

      {/* Right content */}
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div>
          <h3
            className="
              line-clamp-2
              text-[18px]
              font-semibold
              leading-[1.4]
              text-brand-green-dark
            "
          >
            {product.name}
          </h3>

          <p
            className="
              mt-2
              line-clamp-2
              body-sm
              leading-relaxed
              text-brand-muted-green
            "
          >
            {product.description}
          </p>
        </div>

        <Link
          href={product.href}
          className="
    mt-auto
    flex
    w-fit
    items-center
    gap-2
    rounded-full
    bg-brand-green
    px-4
    py-2.5
    text-[13px]
    font-semibold
    text-brand-white
    transition-all
    duration-300
    hover:bg-brand-green-dark
    hover:gap-2.5
  "
        >
          <ShoppingBag size={15} />

          <span>Check out</span>

          <span
            className="
      flex
      h-5
      w-5
      items-center
      justify-center
      rounded-full
      bg-brand-white
      text-brand-green
      transition-transform
      duration-300
      group-hover:translate-x-0.5
    "
          >
            <ArrowRight size={12} />
          </span>
        </Link>
      </div>
    </article>
  );
}
