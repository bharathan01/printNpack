import ProductCategoryCard from "../ui/ProductCategoryCard";
import { productCategories } from "@/src/constants/data/productCategories";

function getGridClass(index: number, total: number): string {
  if (total === 1) return "sm:col-span-12";
  if (total === 2) return "sm:col-span-6";
  if (index === 0) return "sm:col-span-7 sm:row-span-2";
  if (index <= 2) return "sm:col-span-5";
  const remaining = total - 3;
  if (remaining === 1) return "sm:col-span-12";
  if (remaining === 2) return "sm:col-span-6";
  if (remaining % 3 === 0) return "sm:col-span-4";
  return "sm:col-span-6";
}

export default function ProductCategorySectionOld() {
  const total = productCategories.length;

  return (
    <section className="w-full px-3 pt-20 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto">
        {/* Header */}
        <div className="mb-16 flex items-end justify-between">
          <div>
            <h2 className="heading-1 text-foreground">Our Product Range</h2>
          </div>

          <p className="hidden  text-right body-xl text-foreground sm:block">
            Unlock the secret to brand radiance with our handpicked selection
            <br />
            of premium packaging architectures.
          </p>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:auto-rows-[200px]">
          {productCategories.map((category, index) => (
            <ProductCategoryCard
              key={category.id}
              category={category}
              className={`min-h-[220px] sm:min-h-0 ${getGridClass(index, total)}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
