import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ReadyToStartSection() {
  return (
    <section className="w-full px-3 py-10 sm:px-5 sm:py-14">
      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[1800px]
          overflow-hidden
          rounded-[40px]
          bg-brand-green
          px-6
          py-12
          text-center
          sm:px-10
          lg:px-16
        "
      >
    
        {/* Left glow */}
        <div
          className="
            pointer-events-none
            absolute
            left-0
            top-0
            h-full
            w-[35%]
            bg-gradient-to-r
            from-white/10
            to-transparent
          "
        />

        {/* Right glow */}
        <div
          className="
            pointer-events-none
            absolute
            right-0
            top-0
            h-full
            w-[30%]
            bg-gradient-to-l
            from-white/10
            to-transparent
          "
        />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-[900px]">
          <h2
            className="
              text-[34px]
              font-semibold
              leading-tight
              tracking-tight
              text-brand-white
              sm:text-[44px]
              lg:text-[56px]
            "
          >
            Ready to Power Your Next Project?
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-[850px]
              text-[16px]
              leading-[1.7]
              text-brand-white-muted
              sm:text-[18px]
              lg:text-[20px]
            "
          >
            Whether you&apos;re building residential, commercial, industrial, or
            infrastructure projects, our trusted products and expert support are
            here to keep your projects moving forward.
          </p>

          <Link
            href="/contact-us"
            className="
              group
              mt-8
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-brand-white
              px-6
              py-3.5
              text-[15px]
              font-semibold
              text-brand-green
              transition-all
              duration-300
              hover:scale-[1.03]
              hover:bg-brand-beige
              sm:px-7
              sm:text-[16px]
            "
          >
            Request a Quote Today
            <span
              className="
                flex
                h-6
                w-6
                items-center
                justify-center
                rounded-full
                bg-brand-green
                text-brand-white
                transition-transform
                duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            >
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
