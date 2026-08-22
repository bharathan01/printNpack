import Image from "next/image";
import { PackageCheck } from "lucide-react";

import whyChooseImage from "@/assets/hero/why-choose-us.png";
import { features } from "@/constants/data/about";

export default function WhyChooseUsSection() {
  return (
    <section className="w-full bg-brand-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="space-y-0 flex flex-col justify-center">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`
                    py-5
                    ${index !== 0 ? "border-t border-brand-border/40" : ""}
                `}
              >
                <h3 className="text-[16px] font-semibold text-brand-green-dark sm:text-[18px]">
                  {feature.title}
                </h3>

                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-brand-muted-green sm:text-[14px]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          {/* Left */}
          <div>
            <h2
              className="
                mt-3
                
                text-[36px]
                font-semibold
                leading-[1.15]
                tracking-tight
                text-brand-green-dark
                sm:text-[48px]
                lg:text-[54px]
                text-end
              "
            >
              Why Choose Us for Your
              <span className="font-normal text-brand-muted-green">
                {" "}
                Packaging Needs?
              </span>
            </h2>

            {/* Image */}
            <div className="relative mt-8 aspect-[1.3/1] overflow-hidden rounded-[20px]">
              <Image
                src={whyChooseImage}
                alt="Packaging solutions"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right */}
        </div>
      </div>
    </section>
  );
}
