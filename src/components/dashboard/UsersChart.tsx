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
import { chartConfig } from "@/config/dashboard";
import { dashboardPeriods, usersChartData } from "@/constants/data/dashboard";
import type { DashboardPeriod } from "@/types/dashboard";

export default function UsersChart() {
  const [period, setPeriod] = useState<DashboardPeriod>("7 Days");
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">{chartConfig.users.title}</h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            {chartConfig.users.description}
          </p>
        </div>
        <div
          className="flex rounded-lg bg-brand-beige p-1"
          aria-label="Users chart period"
        >
          {dashboardPeriods.map((item) => (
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
      </div>
      <div className="h-68 min-h-60 w-full">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart
            data={usersChartData[period]}
            margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              stroke={chartConfig.gridColor}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="label"
              tick={{ fill: chartConfig.mutedColor, fontSize: 12 }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              tick={{ fill: chartConfig.mutedColor, fontSize: 12 }}
              tickLine={false}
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
              dataKey={chartConfig.users.dataKey}
              fill={chartConfig.color}
              name={chartConfig.users.tooltipLabel}
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
