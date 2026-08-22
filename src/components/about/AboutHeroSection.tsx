import Link from "next/link";
import contactHeroBg from "@/assets/hero/contact_hero.png";

export default function AboutHeroSection() {
  return (
    <section className="w-full bg-brand-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto">
        <div
          className="
            relative
            min-h-[300px]
            overflow-hidden
            rounded-[24px]
            bg-brand-green
            sm:min-h-[360px]
            lg:min-h-[420px]
          "
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${contactHeroBg.src})`,
            }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-brand-green-dark/45" />

          {/* Content */}
          <div
            className="
              relative
              z-10
              flex
              min-h-[300px]
              items-center
              px-6
              py-10
              sm:min-h-[360px]
              sm:px-10
              lg:min-h-[420px]
              lg:px-16
            "
          >
            <div>
              {/* Small Icon */}
              <h1
                className="
                  text-[42px]
                  font-medium
                  tracking-tight
                  text-brand-white
                  sm:text-[58px]
                  lg:text-[76px]
                "
              >
                About Us
              </h1>

              <p
                className="
                  mt-4
                  max-w-xl
                  text-[15px]
                  leading-relaxed
                  text-brand-white/80
                  sm:text-[17px]
                "
              >
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Alias
                in fugiat velit quisquam rem, qui asperiores non modi quibusdam
                deleniti at earum possimus provident laudantium nemo aliquid
                laboriosam quia soluta similique facilis dignissimos nulla
              </p>
            </div>
          </div>

          {/* Bottom Right Breadcrumb */}
          <div
            className="
              absolute
              bottom-0
              right-8
              z-20
              hidden
              rounded-t-[20px]
              bg-brand-white
              px-6
              py-4
              sm:block
            "
          >
            <div className="flex items-center gap-2 text-[12px]">
              <Link
                href="/"
                className="
                  text-brand-muted-green
                  transition
                  hover:text-brand-green
                "
              >
                Home
              </Link>

              <span className="text-brand-border">/</span>

              <span className="font-medium text-brand-green-dark">Contact</span>
            </div>
          </div>
        </div>

        {/* Mobile Breadcrumb */}
        <div className="flex items-center gap-2 px-2 pt-4 text-[12px] sm:hidden">
          <Link
            href="/"
            className="text-brand-muted-green hover:text-brand-green"
          >
            Home
          </Link>

          <span className="text-brand-border">/</span>

          <span className="font-medium text-brand-green-dark">Contact</span>
        </div>
      </div>
    </section>
  );
}
