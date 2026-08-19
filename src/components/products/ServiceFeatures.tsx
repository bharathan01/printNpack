import { services } from "@/constants/data/products";

export default function ServiceFeatures() {
  return (
    <section className="w-full  px-3 py-4 sm:px-5">
      <div
        className="
          mx-auto
          grid
          w-full
          grid-cols-1
          overflow-hidden
          rounded-[14px]
          border
          border-brand-border/50
          bg-brand-beige
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className={`
                flex
                items-center
                gap-4
                px-6
                py-6

                ${
                  index !== services.length - 1
                    ? "border-b border-brand-border/50 lg:border-b-0 lg:border-r"
                    : ""
                }

                ${index === 1 ? "sm:border-r-0 lg:border-r" : ""}

                ${
                  index < 2
                    ? "sm:border-b sm:border-brand-border/50 lg:border-b-0"
                    : ""
                }
              `}
            >
              {/* Icon */}
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  text-brand-green
                "
              >
                <Icon size={38} strokeWidth={1.6} />
              </div>

              {/* Content */}
              <div>
                <h3
                  className="
                    text-[14px]
                    font-bold
                    uppercase
                    tracking-[0.03em]
                    text-brand-green-dark
                    sm:text-[15px]
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    mt-1
                    text-[13px]
                    text-brand-muted-green
                    sm:text-[14px]
                  "
                >
                  {service.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
