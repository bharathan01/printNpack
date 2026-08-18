import { ProductCategory } from "@/src/types/client/page";
import Image from "next/image";

interface ProductCategoryCardProps {
  category: ProductCategory;
  className?: string;
}

export default function ProductCategoryCard({
  category,
  className = "",
}: ProductCategoryCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-xl cursor-pointer ${className}`}
    >
      <Image
        src={category.image}
        alt={category.title}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-overlay-start via-brand-overlay-middle to-transparent transition-opacity duration-500 group-hover:opacity-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-overlay-hover-start via-brand-overlay-hover-middle to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 text-brand-white">
        <h3 className="heading-2">{category.title}</h3>
        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:max-h-24 group-hover:opacity-100">
          <p className="pt-2 body-md text-brand-white-muted">
            {category.description}
          </p>
        </div>
      </div>
    </article>
  );
}
