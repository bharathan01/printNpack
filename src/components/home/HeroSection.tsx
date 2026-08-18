import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="px-4 ">
      <div className="relative mx-auto flex min-h-162.5 items-center overflow-hidden rounded-[32px] bg-brand-green px-8 py-16 sm:px-12 lg:px-16 xl:px-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 z-20">
            <h1 className="display-1 text-brand-white">
              Packaging That
              <br />
              Transforms Your Brand.
            </h1>

            <p className="mt-7 max-w-[430px] body-lg text-brand-white-muted">
              Premium, custom-engineered packaging solutions designed to elevate
              the unboxing experience and leave a lasting impression.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="group flex  items-center justify-between gap-8 rounded-full bg-brand-white px-7 py-2 text-sm font-semibold text-brand-green transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>Explore</span>
              </Link>

              <Link
                href="/quote"
                className="flex items-center justify-center rounded-full border border-brand-border px-7 text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-white hover:text-brand-green"
              >
                Get a Quote
              </Link>
            </div>
          </div>
          <div className="relative lg:absolute lg:right-0 lg:top-0 lg:bottom-0 w-full lg:w-[48%] xl:w-[50%] h-[400px] sm:h-[500px] lg:h-full z-10 lg:col-span-5">
            <div
              className="
                relative
                w-full
                h-full
                overflow-hidden
                lg:rounded-l-[32px]
              "
            >
              <div
                className="
                  relative
                  w-full
                  h-full
                  transition-all
                  duration-700
                  ease-out
                "
              >
                <Image
                  src="/images/hero-packaging.png"
                  alt="Custom packaging products showcase"
                  fill
                  className="object-cover object-left"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
