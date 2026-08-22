"use client";

import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { orderTrendsChartData } from "@/constants/data/orders";

type PeriodType = "7 Days" | "Month" | "Year";

export default function DashboardChart() {
  const [period, setPeriod] = useState<PeriodType>("7 Days");
  const data = orderTrendsChartData[period];

  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">Orders Performance Trends</h2>
          <p className="mt-1 text-sm text-brand-muted-green">Visualize volume changes across order statuses</p>
        </div>
        <div className="flex rounded-lg bg-brand-beige p-1" aria-label="Orders period selector">
          {(["7 Days", "Month", "Year"] as PeriodType[]).map((item) => (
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
      <div className="h-96 min-h-80 w-full">
        <ResponsiveContainer height="100%" width="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="#c6c6c3" strokeDasharray="3 3" vertical={false} />
            <XAxis axisLine={false} dataKey="label" tick={{ fill: "#53605a", fontSize: 12 }} tickLine={false} />
            <YAxis axisLine={false} tick={{ fill: "#53605a", fontSize: 12 }} tickLine={false} />
            <Tooltip contentStyle={{ border: "1px solid #c6c6c3", borderRadius: "10px", fontSize: "12px" }} />
            <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
            <Line dataKey="total" name="Total Orders" stroke="#063932" strokeWidth={3} dot={{ r: 3 }} type="monotone" />
            <Line dataKey="pending" name="New / Pending" stroke="#d97706" strokeWidth={2} dot={{ r: 2 }} type="monotone" />
            <Line dataKey="processing" name="Processing" stroke="#2563eb" strokeWidth={2} dot={{ r: 2 }} type="monotone" />
            <Line dataKey="shipped" name="Shipped" stroke="#6366f1" strokeWidth={2} dot={{ r: 2 }} type="monotone" />
            <Line dataKey="delivered" name="Delivered" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} type="monotone" />
            <Line dataKey="cancelled" name="Cancelled" stroke="#ef4444" strokeWidth={2} dot={{ r: 2 }} type="monotone" />
            <Line dataKey="returned" name="Returned" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 2 }} type="monotone" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
