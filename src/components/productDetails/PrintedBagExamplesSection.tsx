import { bagExamples } from "@/constants/data/products";
import Image from "next/image";

export default function PrintedBagExamplesSection() {
  return (
    <section className="w-full bg-brand-white py-12 sm:py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-8">
          <h2 className="text-[28px] font-bold leading-tight text-brand-green-dark sm:text-[36px]">
            Field Installations & Equipment Gallery
          </h2>

          <p className="mt-2 body-lg text-brand-muted-green">
            Certified electrical components in real-world commercial, industrial, and residential projects.
          </p>
        </div>

        {/* Images */}
        <div
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:grid-cols-4
            lg:gap-5
          "
        >
          {bagExamples.map((bag) => (
            <div
              key={bag.id}
              className="
                group
                relative
                aspect-[1/1]
                overflow-hidden
                rounded-2xl
                border
                border-brand-border/50
                bg-brand-beige
              "
            >
              <Image
                src={bag.image}
                alt={bag.alt}
                fill
                className="
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
