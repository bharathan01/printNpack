"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { paymentChartConfig } from "@/config/payment";
import { paymentChartData } from "@/constants/data/payment";
import type { PaymentChartMetric, PaymentDateRange } from "@/types/payment";

interface PaymentChartProps {
  dateRange: PaymentDateRange;
}

const metrics: { key: PaymentChartMetric; label: string }[] = [
  { key: "amount", label: "Payment Amount" },
  { key: "count", label: "Transaction Count" },
];

export default function PaymentChart({ dateRange }: PaymentChartProps) {
  const [metric, setMetric] = useState<PaymentChartMetric>("amount");
  const data = paymentChartData[dateRange]?.[metric] ?? [];

  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">Payment Performance</h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            {metric === "amount" ? "Successful vs refunded payment amounts" : "Transaction counts by status"}
          </p>
        </div>
        <div className="flex rounded-lg bg-brand-beige p-1" aria-label="Chart metric toggle">
          {metrics.map((m) => (
            <button
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${metric === m.key ? "bg-brand-white text-brand-green shadow-sm" : "text-brand-muted-green hover:text-brand-green"}`}
              key={m.key}
              onClick={() => setMetric(m.key)}
              type="button"
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div className="h-68 min-h-60 w-full">
        <ResponsiveContainer height="100%" width="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid stroke={paymentChartConfig.gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis axisLine={false} dataKey="label" tick={{ fill: paymentChartConfig.mutedColor, fontSize: 12 }} tickLine={false} />
            <YAxis axisLine={false} tick={{ fill: paymentChartConfig.mutedColor, fontSize: 12 }} tickLine={false} />
            <Tooltip contentStyle={{ border: "1px solid #c6c6c3", borderRadius: "10px", fontSize: "12px" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            {metric === "amount" ? (
              <>
                <Area dataKey="successAmount" fill={paymentChartConfig.successColor} fillOpacity={0.1} name="Successful Amount" stroke={paymentChartConfig.successColor} strokeWidth={2} type="monotone" />
                <Area dataKey="refundedAmount" fill={paymentChartConfig.refundColor} fillOpacity={0.1} name="Refunded Amount" stroke={paymentChartConfig.refundColor} strokeWidth={2} type="monotone" />
              </>
            ) : (
              <>
                <Area dataKey="successful" fill={paymentChartConfig.successColor} fillOpacity={0.1} name="Successful" stroke={paymentChartConfig.successColor} strokeWidth={2} type="monotone" />
                <Area dataKey="pending" fill={paymentChartConfig.pendingColor} fillOpacity={0.1} name="Pending" stroke={paymentChartConfig.pendingColor} strokeWidth={2} type="monotone" />
                <Area dataKey="failed" fill={paymentChartConfig.failedColor} fillOpacity={0.1} name="Failed" stroke={paymentChartConfig.failedColor} strokeWidth={2} type="monotone" />
              </>
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
