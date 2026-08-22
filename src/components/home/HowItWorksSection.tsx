import { processSteps } from "@/constants/data/home";

export default function HowItWorksSection() {
  return (
    <section className="overflow-hidden  py-16 sm:py-20 lg:py-24">
      {/* No max-width */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2
              className="
                mt-5
                max-w-[430px]
                text-[30px]
                font-bold
                leading-[1.1]
                text-brand-green-dark
                sm:text-[38px]
                lg:text-[44px]
              "
            >
              Packaging made simple for your business.
            </h2>
          </div>

          <div className="lg:pt-4">
            <p
              className="
                max-w-[650px]
                body-xl text-foreground sm:block
            
              "
            >
              From choosing the right packaging to customizing your products, we
              make the entire ordering process simple and hassle-free. Whether
              you need expert advice on material selection or precise artwork
              adjustments, our specialists are here to assist at every step.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid  md:grid-cols-3">
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.step}
                className={`
                relative
                grid
                h-[620px]
                grid-rows-[1fr_360px]
                overflow-hidden
                p-7
                sm:h-[680px]
                sm:grid-rows-[1fr_400px]
                sm:p-8
                ${step.featured ? "bg-brand-green" : "bg-brand-green/10"}

                ${step.step === "01" ? "rounded-bl-[60px]" : ""}
                ${step.step === "03" ? "rounded-tr-[60px]" : ""}
            `}
              >
                {/* Top Content */}
                <div className="relative z-10">
                  <span
                    className={`
                      mt-6
                      block
                      text-[12px]
                      font-medium

                      ${
                        step.featured
                          ? "text-brand-white/60"
                          : "text-brand-muted-green"
                      }
                    `}
                  >
                    {step.step}
                  </span>

                  <h3
                    className={`
                      mt-3
                      text-[22px]
                      font-semibold
                      leading-tight
                      sm:text-[26px]

                      ${
                        step.featured
                          ? "text-brand-white"
                          : "text-brand-green-dark"
                      }
                    `}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`
                      mt-4
                      max-w-[360px]
                      text-[14px]
                      leading-relaxed

                      ${
                        step.featured
                          ? "text-brand-white/65"
                          : "text-brand-muted-green"
                      }
                    `}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Fixed Image Area */}
                <div className="relative w-full overflow-hidden rounded-t-[20px]">
                  <img
                    src={step.image.src}
                    alt={step.title}
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                      object-top
                    "
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
