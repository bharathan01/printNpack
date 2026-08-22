import { BadgeCheck, ClipboardCheck, Sparkles } from "lucide-react";

const efficiencyStats = [
  {
    id: 1,
    icon: BadgeCheck,
    value: "99",
    suffix: "%",
    title: "Data Accuracy",
    description: "Reduce errors and improve order accuracy.",
  },
  {
    id: 2,
    icon: ClipboardCheck,
    value: "40",
    suffix: "%",
    title: "Less Manual Work",
    description: "Simplify repetitive tasks and save valuable time.",
  },
  {
    id: 3,
    icon: Sparkles,
    value: "80",
    suffix: "%",
    title: "Faster Ordering",
    description: "Manage orders quickly and efficiently.",
    featured: true,
  },
];

export default function EfficiencySection() {
  return (
    <section className="overflow-hidden bg-brand-white py-16 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Top labels */}
        <div className="flex items-center justify-between text-[11px] font-medium text-brand-muted-green">
          <span className="hidden sm:block">Efficiency</span>

          <span>02</span>
        </div>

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
            Packaging Made
            <br />
            Simple & Efficient
          </h2>

          <p
            className="
              max-w-[500px]
              text-[14px]
              leading-relaxed
              text-brand-muted-green
              sm:text-[16px]
              lg:pt-3
            "
          >
            Save time by simplifying your packaging process. Browse products,
            customize your order, and manage everything in one seamless
            experience.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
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
