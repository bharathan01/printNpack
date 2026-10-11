import { sizeChart } from "@/constants/data/products";

export default function SizeChartSection() {
  return (
    <section className="w-full bg-brand-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-7 w-full">
          <h2 className="text-[28px] font-bold text-center leading-tight text-brand-green-dark sm:text-[40px]">
            Wire Gauge & Load Specifications
          </h2>

          <p className="mt-3 max-w-6xl text-[16px] text-center leading-relaxed  sm:text-[18px]">
            Choose the appropriate conductor size and current-carrying capacity for your electrical installations.<br/>
            Always consult local electrical codes and certified load requirements before installation.
          </p>
        </div>

        {/* Table Container */}
        <div className="w-full overflow-x-auto">
          <div
            className="
              min-w-[650px]
              overflow-hidden
              rounded-[18px]
              border
              border-brand-border/40
              bg-brand-white
            "
          >
            {/* Table Header */}
            <div
              className="
                grid
                grid-cols-[140px_180px_1fr]
                gap-4
                border-b
                border-brand-border/50
                bg-brand-beige
                px-5
                py-4
                sm:px-6
              "
            >
              <div className="text-[14px] font-semibold text-brand-green-dark sm:text-[15px]">
                Wire Gauge
              </div>

              <div className="text-[14px] font-semibold text-brand-green-dark sm:text-[15px]">
                Current Rating
              </div>

              <div className="text-[14px] font-semibold text-brand-green-dark sm:text-[15px]">
                Application
              </div>
            </div>

            {/* Table Rows */}
            {sizeChart.map((item) => (
              <div
                key={item.size}
                className="
                  grid
                  grid-cols-[140px_180px_1fr]
                  gap-4
                  border-b
                  border-brand-border/40
                  px-5
                  py-4
                  transition-colors
                  last:border-b-0
                  hover:bg-brand-beige/40
                  sm:px-6
                  sm:py-5
                "
              >
                {/* Size */}
                <div className="text-[14px] font-semibold text-brand-green-dark sm:text-[16px]">
                  {item.size}
                </div>

                {/* Dimensions */}
                <div className="text-[14px] leading-relaxed text-brand-muted-green sm:text-[16px]">
                  {item.dimensions}
                </div>

                {/* Best For */}
                <div className="text-[14px] leading-relaxed text-brand-muted-green sm:text-[16px]">
                  {item.bestFor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
