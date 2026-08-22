"use client";

import { useMemo } from "react";
import { mockOrders } from "@/constants/data/orders";
import DashboardStats from "@/components/order/DashboardStats";
import DashboardChart from "@/components/order/DashboardChart";
import DashboardOrdersTable from "@/components/order/DashboardOrdersTable";

const LATEST_ORDERS_LIMIT = 15;

export default function OrdersPage() {
  const latestOrders = useMemo(
    () => [...mockOrders]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, LATEST_ORDERS_LIMIT),
    [],
  );

  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <DashboardStats orders={mockOrders} />
      <DashboardChart />
      <DashboardOrdersTable orders={latestOrders} />
    </div>
  );
}
