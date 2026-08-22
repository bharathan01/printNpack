"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import StatCard from "@/components/common/StatCard";
import AnalyticsRangeFilter from "@/components/ui/AnalyticsRangeFilter";
import ProductActivityTable from "@/components/ui/ProductActivityTable";
import PageActivityTable from "@/components/ui/PageActivityTable";
import {
  analyticsChartConfig,
  analyticsOverviewConfig,
} from "@/config/analytics";
import {
  getFunnel,
  getOverview,
  getPageActivity,
  getPageGraph,
  getProductActivity,
  getProductGraph,
  recentActivities,
} from "@/constants/data/analytics";
import type {
  AnalyticsRange,
} from "@/types/analytics";
export default function AnalyticsDashboard() {
  const [range, setRange] = useState<AnalyticsRange>("Last 7 Days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const overview = getOverview(range);
  const funnel = getFunnel(range);
  const productGraph = getProductGraph(range);
  const pageGraph = getPageGraph(range);
  const products = useMemo(() => getProductActivity(range), [range]);
  const pages = useMemo(() => getPageActivity(range), [range]);
  return (
    <div className="mx-auto max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
        </div>
        <AnalyticsRangeFilter
          customEnd={customEnd}
          customStart={customStart}
          range={range}
          setCustomEnd={setCustomEnd}
          setCustomStart={setCustomStart}
          setRange={setRange}
        />
      </header>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsOverviewConfig.map((stat) => (
          <StatCard
            icon={stat.icon}
            key={stat.key}
            label={stat.label}
            value={overview[stat.key]}
          />
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-brand-border/30 bg-brand-white p-5">
          <h2 className="font-semibold text-brand-green">Visitor Trend</h2>
          <div className="mt-4 h-76">
            <ResponsiveContainer height="100%" width="100%">
              <BarChart data={pageGraph}>
                <CartesianGrid
                  stroke={analyticsChartConfig.grid}
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="views"
                  fill={analyticsChartConfig.primary}
                  name="Page views"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded-xl border border-brand-border/30 bg-brand-white p-5">
          <h2 className="font-semibold text-brand-green">Conversion Funnel</h2>
          <div className="mt-4 space-y-3">
            {funnel.map((stage) => (
              <div key={stage.label}>
                <div className="flex justify-between text-sm">
                  <span>{stage.label}</span>
                  <span>
                    {stage.visitors.toLocaleString()} · {stage.conversionRate}%
                  </span>
                </div>
                <div className="mt-1 h-2 rounded bg-brand-beige">
                  <div
                    className="h-2 rounded bg-brand-green"
                    style={{ width: `${stage.conversionRate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
      <section className="rounded-xl border border-brand-border/30 bg-brand-white p-5">
        <h2 className="font-semibold text-brand-green">Product Activity</h2>
        <div className="mt-4 h-90">
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={productGraph}>
              <CartesianGrid
                stroke={analyticsChartConfig.grid}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="views" fill={analyticsChartConfig.primary} />
              <Bar dataKey="addToCart" fill="#53605a" />
              <Bar dataKey="checkout" fill="#82918b" />
              <Bar dataKey="orders" fill="#b4beb9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      <ProductActivityTable rows={products} />
      <section className="rounded-xl border border-brand-border/30 bg-brand-white p-5">
        <h2 className="font-semibold text-brand-green">Page Activity</h2>
        <div className="mt-4 h-80">
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={pageGraph}>
              <CartesianGrid
                stroke={analyticsChartConfig.grid}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="views"
                fill={analyticsChartConfig.primary}
                name="Page views"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      <PageActivityTable rows={pages} />
      <section className="rounded-xl border border-brand-border/30 bg-brand-white">
        <div className="p-5">
          <h2 className="font-semibold text-brand-green">
            Recent User Activity
          </h2>
          <p className="text-sm text-brand-muted-green">
            User and anonymous visitor events.
          </p>
        </div>
        <ul className="divide-y divide-brand-border/20">
          {recentActivities.map((activity) => (
            <li
              className="flex flex-wrap justify-between gap-2 p-4 text-sm"
              key={activity.id}
            >
              <p>
                <span className="font-medium text-brand-green">
                  {activity.visitor}
                </span>{" "}
                {activity.event} {activity.subject}
              </p>
              <time className="text-brand-muted-green">
                {activity.timestamp}
              </time>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
