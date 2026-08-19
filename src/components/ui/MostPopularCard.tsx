import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PopularProduct } from "@/types/client/page";

interface MostPopularCardProps {
  product: PopularProduct;
}

export default function MostPopularCard({ product }: MostPopularCardProps) {
  return (
    <article
      className="
        group
        w-full
        max-w-[260px]
        overflow-hidden
        rounded-md
        border
        border-brand-border/40
        bg-brand-white
        p-2
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-md">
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

        {product.badge && (
          <span
            className="
              absolute
              left-2
              top-2
              rounded-full
              bg-background/85
              px-2.5
              py-1
              text-[9px]
              font-medium
              text-brand-green-dark
              backdrop-blur-sm
            "
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="px-2 pb-1 pt-3">
        <h3 className="text-[15px] font-bold leading-tight text-brand-green-dark">
          {product.name}
        </h3>

        <p className="mt-1 text-[12px] font-medium text-brand-muted-green">
          {product.subtitle}
        </p>

        <p className="mt-1 line-clamp-2 text-[11px] leading-[1.4] text-brand-muted-green">
          {product.description}
        </p>

        {/* Bottom */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div
            className="
              rounded-full
              bg-brand-beige-dark
              px-3
              py-1.5
              text-[13px]
              font-semibold
              text-brand-green-dark
            "
          >
            ${product.price}
          </div>

          <Link
            href={product.href}
            className="
              flex
              items-center
              gap-1.5
              rounded-full
              bg-foreground
              px-3
              py-2
              text-[11px]
              font-semibold
              text-background
              transition-transform
              duration-200
              hover:scale-[1.03]
            "
          >
            Buy Now
            <span
              className="
                flex
                h-4
                w-4
                items-center
                justify-center
                rounded-full
                bg-background
                text-foreground
              "
            >
              <ArrowUpRight size={10} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
