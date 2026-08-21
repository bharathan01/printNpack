"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const chartData = {
  "7 Days": [{ label: "Mon", users: 34 }, { label: "Tue", users: 49 }, { label: "Wed", users: 38 }, { label: "Thu", users: 61 }, { label: "Fri", users: 55 }, { label: "Sat", users: 73 }, { label: "Sun", users: 67 }],
  Month: [{ label: "Week 1", users: 164 }, { label: "Week 2", users: 207 }, { label: "Week 3", users: 189 }, { label: "Week 4", users: 243 }],
  Year: [{ label: "Jan", users: 512 }, { label: "Mar", users: 634 }, { label: "May", users: 587 }, { label: "Jul", users: 743 }, { label: "Sep", users: 821 }, { label: "Nov", users: 908 }],
};
type Period = keyof typeof chartData;
const periods: Period[] = ["7 Days", "Month", "Year"];

export default function UsersChart() {
  const [period, setPeriod] = useState<Period>("7 Days");
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold text-brand-green">New users</h2><p className="mt-1 text-sm text-brand-muted-green">Registrations over time</p></div><div className="flex rounded-lg bg-brand-beige p-1" aria-label="Users chart period">{periods.map((item) => <button className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${period === item ? "bg-brand-white text-brand-green shadow-sm" : "text-brand-muted-green hover:text-brand-green"}`} key={item} onClick={() => setPeriod(item)} type="button">{item}</button>)}</div></div>
      <div className="h-68 min-h-60 w-full"><ResponsiveContainer height="100%" width="100%"><BarChart data={chartData[period]} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}><CartesianGrid stroke="#c6c6c3" strokeDasharray="3 3" vertical={false} /><XAxis axisLine={false} dataKey="label" tick={{ fill: "#53605a", fontSize: 12 }} tickLine={false} /><YAxis axisLine={false} tick={{ fill: "#53605a", fontSize: 12 }} tickLine={false} /><Tooltip contentStyle={{ border: "1px solid #c6c6c3", borderRadius: "10px", fontSize: "12px" }} cursor={{ fill: "#eeecea" }} /><Bar dataKey="users" fill="#063932" name="Users" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
    </section>
  );
}
