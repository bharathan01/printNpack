import { bagFeatures } from "@/constants/data/products";

export default function BagFeaturesSection() {
  return (
    <section className="w-full ">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="
            grid
            grid-cols-1
            overflow-hidden
            rounded-2xl
            border
            border-brand-border/50
            bg-brand-white
            sm:grid-cols-2
            lg:grid-cols-5
          "
        >
          {bagFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`
                  flex
                  items-center
                  gap-3
                  px-5
                  py-5

                  ${
                    index !== bagFeatures.length - 1
                      ? `
                        border-b
                        border-brand-border/40
                        sm:border-r
                        lg:border-b-0
                      `
                      : ""
                  }
                `}
              >
                {/* Icon */}
                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    text-brand-green
                  "
                >
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div>
                  <h3
                    className="
                      text-[13px]
                      font-bold
                      uppercase
                      tracking-[0.02em]
                      text-brand-green-dark
                    "
                  >
                    {feature.title}
                  </h3>

                  <p
                    className="
                      mt-1
                      text-[12px]
                      text-brand-muted-green
                    "
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
