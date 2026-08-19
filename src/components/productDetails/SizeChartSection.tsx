import { sizeChart } from "@/constants/data/products";

export default function SizeChartSection() {
  return (
    <section className="w-full bg-brand-white py-12">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8">
          <h2 className="text-[32px] font-bold leading-tight text-brand-green-dark sm:text-[40px]">
            Flat Handle Bag Dimensions & Sizes
          </h2>

          <p className="mt-4 max-w-4xl text-[17px] leading-relaxed text-brand-muted-green sm:text-[20px]">
            Medium is the most popular size for Irish cafés and delis. Read our{" "}
            paper bags with logo guide to compare flat handle, twisted handle,
            and SOS styles.
          </p>
        </div>

        {/* Table */}
        <div
          className="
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
              grid-cols-[105px_155px_1fr]
              gap-4
              border-b
              border-brand-border/50
              bg-brand-beige
              px-5
              py-4
              sm:grid-cols-[160px_220px_1fr]
              sm:px-6
            "
          >
            <div className="text-[15px] font-semibold text-brand-green-dark">
              Size
            </div>

            <div className="text-[15px] font-semibold text-brand-green-dark">
              Dimensions
            </div>

            <div className="text-[15px] font-semibold text-brand-green-dark">
              Best for
            </div>
          </div>

          {/* Table Rows */}
          {sizeChart.map((item) => (
            <div
              key={item.size}
              className="
                grid
                grid-cols-[105px_155px_1fr]
                gap-4
                border-b
                border-brand-border/40
                px-5
                py-5
                last:border-b-0
                sm:grid-cols-[160px_220px_1fr]
                sm:px-6
              "
            >
              {/* Size */}
              <div className="text-[15px] font-semibold text-brand-green-dark sm:text-[17px]">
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
    </section>
  );
}
