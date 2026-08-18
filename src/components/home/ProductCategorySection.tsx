import { productCatagory } from "@/src/constants/data/productCategories";
import Link from "next/link";
import CategoryCard from "../ui/CategoryCard";

export default function ProductCategorySection() {
  return (
    <section className="w-full pt-20 pb-20">
      <div className="mx-auto  px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="heading-2 text-brand-green-dark">Shop by Category</h2>

          <Link
            href="/products"
            className="
              caption
              flex
              items-center
              gap-1
              text-brand-muted-green
              transition-colors
              hover:text-brand-green
            "
          >
            View all collections
            <span className="text-sm">→</span>
          </Link>
        </div>
        <div
          className="
            no-scrollbar
            flex
            gap-3
            overflow-x-auto
            pb-2
            sm:gap-5
          "
        >
          {productCatagory.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              image={category.image}
              href={category.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
