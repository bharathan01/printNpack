import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/hero/hero.png";

export default function HeroSection() {
  return (
    <section className="px-4">
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[650px]
          items-center
          overflow-hidden
          rounded-[32px]
          px-8
          py-16
          sm:px-12
          lg:px-16
          xl:px-20
        "
      >
        {/* Background Image */}
        <Image
          src={hero}
          alt="Electrical equipment and supplies"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

  
        {/* Optional gradient for better text readability */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-brand-green
            via-brand-green/80
            to-brand-green/30
          "
        />

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-[720px]">
            <h1 className="display-1 text-brand-white">
              Powering Projects
              <br />
              With Precision.
            </h1>

            <p className="mt-7 max-w-[430px] body-lg text-brand-white-muted">
              Industry-grade electrical supplies, cables, switches, circuit
              breakers, and tools engineered for performance, safety, and longevity.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="
                  group
                  flex
                  items-center
                  justify-between
                  gap-8
                  rounded-full
                  bg-brand-white
                  px-7
                  py-3
                  text-sm
                  font-semibold
                  text-brand-green
                  transition-transform
                  duration-200
                  hover:scale-[1.02]
                "
              >
                Explore
              </Link>

              <Link
                href="/quote"
                className="
                  flex
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-brand-white/40
                  px-7
                  py-3
                  text-sm
                  font-semibold
                  text-brand-white
                  transition-colors
                  duration-200
                  hover:bg-brand-white
                  hover:text-brand-green
                "
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
