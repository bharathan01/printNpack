import Image from "next/image";

import productsHero from "@/assets/hero/products_list.png";
// Change the path to your actual image

export default function ProductsHero() {
  return (
    <section className="w-full px-3 pt-3 sm:px-5 sm:pt-5">
      <div
        className="
          relative
          min-h-[380px]
          w-full
          overflow-hidden
          rounded-[24px]
          sm:min-h-[440px]
          lg:min-h-[500px]
        "
      >
        {/* Background Image */}
        <Image
          src={productsHero}
          alt="Premium electrical supplies and equipment"
          fill
          priority
          className="object-cover object-center"
        />
        <div
          className="
            absolute
            inset-0 
            to-transparent
          "
        />

        {/* Content */}
        <div
          className="
            relative
            z-10
            flex
            min-h-[380px]
            max-w-[620px]
            flex-col
            justify-center
            px-6
            py-12
            sm:min-h-[440px]
            sm:px-10
            lg:min-h-[500px]
            lg:px-16
          "
        >
          {/* Small Label */}
          <div className="flex items-center gap-2">
            <p
              className="
                body-sm
                font-semibold
                text-brand-green
              "
            >
              Explore Our Electrical Catalog
            </p>
          </div>

          {/* Title */}
          <h1
            className="
              mt-5
              max-w-[600px]
              text-[42px]
              font-bold
              leading-[1.05]
              tracking-[-0.04em]
              text-brand-green-dark
              sm:text-[58px]
              lg:text-[72px]
            "
          >
            Electrical Supplies Built for Performance.
          </h1>

          {/* Description */}
          <p
            className="
              mt-6
              max-w-[500px]
              body-lg
              text-brand-muted-green
              sm:text-[18px]
            "
          >
            Discover certified wiring, modular switches, heavy-duty circuit breakers,
            and luminaires engineered for residential, commercial, and industrial installations.
          </p>
        </div>
      </div>
    </section>
  );
}
