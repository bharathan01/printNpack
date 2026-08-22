import { Check, Package } from "lucide-react";

const focusAreas = [
  "Custom Packaging Solutions",
  "Quality Materials & Manufacturing",
  "Retail & Food Packaging",
  "Eco-Friendly Packaging Options",
  "Bulk Orders & Wholesale Supply",
];

export default function WhatWeDoSection() {
  return (
    <section className="w-full bg-brand-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto  px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-2">
              <Package size={14} className="text-brand-green" />

              <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-green">
                What We Do
              </span>
            </div>

            <h2
              className="
                mt-4
                max-w-[520px]
                text-[36px]
                font-semibold
                leading-[1.15]
                tracking-tight
                text-brand-green-dark
                sm:text-[48px]
                lg:text-[56px]
              "
            >
              Packaging Solutions Built Around Your Business
            </h2>

            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-brand-muted-green">
              From everyday packaging essentials to fully customized solutions,
              we help businesses package, protect, and present their products
              with confidence.
            </p>
          </div>

          {/* Right Content */}
          <div className="pt-1 lg:pt-4">
            <p className="max-w-2xl text-[14px] leading-relaxed text-brand-muted-green sm:text-[15px]">
              We believe great packaging does more than protect a product. It
              helps businesses create a stronger brand, improve customer
              experience, and deliver products safely.
            </p>

            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-brand-muted-green sm:text-[15px]">
              Whether you need packaging for retail, food, shipping, or a custom
              business requirement, our team provides practical solutions
              designed around your needs.
            </p>

            {/* Focus Areas */}
            <div className="mt-8">
              <h3 className="text-[18px] font-semibold text-brand-green-dark">
                Key Areas We Focus On
              </h3>

              <div className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {focusAreas.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span
                      className="
                        flex
                        size-5
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-brand-beige
                        text-brand-green
                      "
                    >
                      <Check size={13} strokeWidth={2.5} />
                    </span>

                    <span className="text-[14px] font-medium text-brand-muted-green">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
