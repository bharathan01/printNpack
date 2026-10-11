import Link from "next/link";
import { ArrowRight } from "lucide-react";


import ProductListCard from "../ui/ProductListCard";
import { productList } from "@/constants/data/home";

export default function ProductListSection() {
  return (
    <section className="w-full py-12 sm:py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="caption uppercase tracking-[0.15em] text-brand-muted-green">
              Explore Products
            </p>

            <h2 className="mt-2 heading-2 text-brand-green-dark">
              Popular Electrical Supplies
            </h2>
          </div>

          {/* View All */}
          <Link
            href="/products"
            className="
              group
              inline-flex
              shrink-0
              items-center
              gap-2
              body-xs-medium
              text-brand-green
              transition-all
              hover:gap-3
            "
          >
            View All
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Products */}
        <div
          className="
            -mx-4
            flex
            snap-x
            snap-mandatory
            gap-4
            overflow-x-auto
            px-4
            pb-3
            no-scrollbar

            sm:mx-0
            sm:grid
            sm:grid-cols-2
            sm:gap-5
            sm:overflow-visible
            sm:px-0

            xl:grid-cols-4
          "
        >
          {productList.map((product) => (
            <div
              key={product.id}
              className="
                w-[85vw]
                shrink-0
                snap-start

                sm:w-auto
              "
            >
              <ProductListCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
