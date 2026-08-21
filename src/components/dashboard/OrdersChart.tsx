"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const chartData = {
  "7 Days": [{ label: "Mon", orders: 42 }, { label: "Tue", orders: 58 }, { label: "Wed", orders: 49 }, { label: "Thu", orders: 71 }, { label: "Fri", orders: 64 }, { label: "Sat", orders: 82 }, { label: "Sun", orders: 76 }],
  Month: [{ label: "Week 1", orders: 198 }, { label: "Week 2", orders: 254 }, { label: "Week 3", orders: 221 }, { label: "Week 4", orders: 297 }],
  Year: [{ label: "Jan", orders: 642 }, { label: "Mar", orders: 781 }, { label: "May", orders: 698 }, { label: "Jul", orders: 854 }, { label: "Sep", orders: 913 }, { label: "Nov", orders: 1042 }],
};
type Period = keyof typeof chartData;
const periods: Period[] = ["7 Days", "Month", "Year"];

export default function OrdersChart() {
  const [period, setPeriod] = useState<Period>("7 Days");
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold text-brand-green">Orders overview</h2><p className="mt-1 text-sm text-brand-muted-green">Orders received over time</p></div><div className="flex rounded-lg bg-brand-beige p-1" aria-label="Orders chart period">{periods.map((item) => <button className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${period === item ? "bg-brand-white text-brand-green shadow-sm" : "text-brand-muted-green hover:text-brand-green"}`} key={item} onClick={() => setPeriod(item)} type="button">{item}</button>)}</div></div>
      <div className="h-68 min-h-60 w-full"><ResponsiveContainer height="100%" width="100%"><LineChart data={chartData[period]} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}><CartesianGrid stroke="#c6c6c3" strokeDasharray="3 3" vertical={false} /><XAxis axisLine={false} dataKey="label" tick={{ fill: "#53605a", fontSize: 12 }} tickLine={false} /><YAxis axisLine={false} tick={{ fill: "#53605a", fontSize: 12 }} tickLine={false} /><Tooltip contentStyle={{ border: "1px solid #c6c6c3", borderRadius: "10px", fontSize: "12px" }} cursor={{ stroke: "#063932", strokeDasharray: "3 3" }} /><Line dataKey="orders" dot={{ fill: "#063932", r: 3 }} name="Orders" stroke="#063932" strokeWidth={3} type="monotone" /></LineChart></ResponsiveContainer></div>
    </section>
  );
}
