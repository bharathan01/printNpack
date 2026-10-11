import { BadgeCheck, ClipboardCheck, Sparkles } from "lucide-react";

const efficiencyStats = [
  {
    id: 1,
    icon: BadgeCheck,
    value: "99",
    suffix: "%",
    title: "Safety Compliance",
    description: "Fully tested and compliant with international safety codes.",
    featured: true,
  },
  {
    id: 2,
    icon: ClipboardCheck,
    value: "100",
    suffix: "%",
    title: "Pure Copper",
    description: "High-grade electrolytic copper ensuring optimal conductivity.",
  },
  {
    id: 3,
    icon: Sparkles,
    value: "24",
    suffix: "/7",
    title: "Expert Support",
    description: "Technical assistance for load calculations and specifications.",
    featured: true,
  },
  {
    id: 4,
    icon: Sparkles,
    value: "50",
    suffix: "k+",
    title: "Units Dispatched",
    description: "Trusted by contractors, builders, and licensed electricians.",
  },
];

export default function EfficiencySection() {
  return (
    <section className="overflow-hidden bg-brand-white py-16 sm:py-20 lg:py-14">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <h2
            className="
              max-w-[620px]
              text-[36px]
              font-semibold
              leading-[1.08]
              text-brand-green-dark
              sm:text-[46px]
              lg:text-[56px]
            "
          >
            Power Supply Made
            <br />
            Simple & Reliable
          </h2>

          <p
            className=" 
              text-right 
              body-xl 
              text-foreground
              lg:pt-3
            "
          >
            Simplify your electrical equipment procurement. Source verified components,
            configure bulk orders, and keep all your installation projects moving
            without delay.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-12 grid gap-4 md:grid-cols-4 lg:gap-5">
          {efficiencyStats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className={`
                  group
                  relative
                  min-h-[280px]
                  overflow-hidden
                  p-6
                  sm:min-h-[320px]
                  sm:p-8

                  ${
                    item.featured
                      ? "bg-brand-green text-brand-white"
                      : "bg-brand-beige text-brand-green-dark"
                  }

                  ${item.id === 1 ? "rounded-tl-[28px] rounded-br-[50px]" : ""}

                  ${item.id === 2 ? "rounded-tl-[28px] rounded-br-[50px]" : ""}

                  ${item.id === 3 ? "rounded-tl-[28px] rounded-br-[50px]" : ""}

                  ${item.id === 4 ? "rounded-tl-[28px] rounded-br-[50px]" : ""}
                `}
              >
                {/* Icon */}
                <div
                  className={`
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-lg
                  `}
                >
                  {/* <Icon size={20} strokeWidth={1.8} /> */}
                </div>

                {/* Percentage */}
                <div className="mt-8 flex items-end">
                  <span
                    className={`
                      text-[72px]
                      font-semibold
                      leading-none
                      tracking-[-0.06em]
                      sm:text-[88px]

                      ${item.featured ? "text-brand-white" : "text-brand-green"}
                    `}
                  >
                    {item.value}
                  </span>

                  <span
                    className={`
                      mb-2
                      ml-2
                      text-[30px]
                      font-semibold
                      leading-none

                      ${
                        item.featured
                          ? "text-brand-white/90"
                          : "text-brand-green"
                      }
                    `}
                  >
                    {item.suffix}
                  </span>
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-7 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                  <h3
                    className={`
                      text-[20px]
                      font-semibold
                      sm:text-[24px]

                      ${
                        item.featured
                          ? "text-brand-white"
                          : "text-brand-green-dark"
                      }
                    `}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`
                      mt-3
                      max-w-[230px]
                      text-[12px]
                      leading-relaxed

                      ${
                        item.featured
                          ? "text-brand-white/65"
                          : "text-brand-muted-green"
                      }
                    `}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
