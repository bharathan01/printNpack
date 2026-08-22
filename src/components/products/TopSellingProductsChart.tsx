"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { productChartConfig } from "@/config/admin-products";
import {
  productChartPeriods,
  topSellingProducts,
} from "@/constants/data/admin-products";
import type { ProductChartPeriod } from "@/types/admin-products";

export default function TopSellingProductsChart() {
  const [period, setPeriod] = useState<ProductChartPeriod>("7 Days");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">
            {productChartConfig.title}
          </h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            {productChartConfig.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex rounded-lg bg-brand-beige p-1"
            aria-label="Top selling products period"
          >
            {productChartPeriods.map((item) => (
              <button
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${period === item ? "bg-brand-white text-brand-green shadow-sm" : "text-brand-muted-green hover:text-brand-green"}`}
                key={item}
                onClick={() => setPeriod(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          {period === "Custom Range" && (
            <>
              <input
                aria-label="Start date"
                className="rounded-lg border border-brand-border/50 bg-brand-white px-2 py-1.5 text-xs text-brand-green"
                onChange={(event) => setStartDate(event.target.value)}
                type="date"
                value={startDate}
              />
              <input
                aria-label="End date"
                className="rounded-lg border border-brand-border/50 bg-brand-white px-2 py-1.5 text-xs text-brand-green"
                onChange={(event) => setEndDate(event.target.value)}
                type="date"
                value={endDate}
              />
            </>
          )}
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart
            data={topSellingProducts[period]}
            layout="vertical"
            margin={{ top: 4, right: 24, left: 30, bottom: 0 }}
          >
            <CartesianGrid
              horizontal={false}
              stroke={productChartConfig.gridColor}
              strokeDasharray="3 3"
            />
            <XAxis
              axisLine={false}
              tick={{ fill: productChartConfig.mutedColor, fontSize: 12 }}
              tickLine={false}
              type="number"
            />
            <YAxis
              axisLine={false}
              dataKey="name"
              tick={{ fill: productChartConfig.mutedColor, fontSize: 12 }}
              tickLine={false}
              type="category"
              width={100}
            />
            <Tooltip
              contentStyle={{
                border: "1px solid #c6c6c3",
                borderRadius: "10px",
                fontSize: "12px",
              }}
              cursor={{ fill: "#eeecea" }}
            />
            <Bar
              dataKey="sales"
              fill={productChartConfig.color}
              name="Units sold"
              radius={[0, 6, 6, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
