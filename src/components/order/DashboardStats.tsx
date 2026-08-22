"use client";

import { useMemo } from "react";
import {
  ShoppingBag,
  Clock,
  Loader2,
  Truck,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";
import StatCard from "@/components/common/StatCard";
import type { Order } from "@/types/order";

interface DashboardStatsProps {
  orders: Order[];
}

export default function DashboardStats({ orders }: DashboardStatsProps) {
  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((o) => o.status === "Pending").length;
    const processing = orders.filter((o) => o.status === "Processing").length;
    const shipped = orders.filter((o) => o.status === "Shipped").length;
    const delivered = orders.filter((o) => o.status === "Delivered").length;
    const cancelled = orders.filter((o) => o.status === "Cancelled").length;
    const returned = orders.filter((o) => o.status === "Returned").length;

    return {
      total,
      pending,
      processing,
      shipped,
      delivered,
      cancelled,
      returned,
    };
  }, [orders]);

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-12">
      {/* First row - 3 cards */}
      <StatCard
        className="lg:col-span-4"
        icon={ShoppingBag}
        label="Total Orders"
        value={stats.total.toString()}
      />

      <StatCard
        className="lg:col-span-4"
        icon={Clock}
        label="New / Pending"
        value={stats.pending.toString()}
      />

      <StatCard
        className="lg:col-span-4"
        icon={Loader2}
        label="Processing"
        value={stats.processing.toString()}
      />

      {/* Second row - 4 cards */}
      <StatCard
        className="lg:col-span-3"
        icon={Truck}
        label="Shipped"
        value={stats.shipped.toString()}
      />

      <StatCard
        className="lg:col-span-3"
        icon={CheckCircle2}
        label="Delivered"
        value={stats.delivered.toString()}
      />

      <StatCard
        className="lg:col-span-3"
        icon={XCircle}
        label="Cancelled"
        value={stats.cancelled.toString()}
      />

      <StatCard
        className="lg:col-span-3"
        icon={RotateCcw}
        label="Returned"
        value={stats.returned.toString()}
      />
    </section>
  );
}
