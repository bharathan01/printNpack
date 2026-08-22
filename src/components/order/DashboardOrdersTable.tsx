"use client";

import Link from "next/link";
import type { Order } from "@/types/order";
import OrdersTable from "./OrdersTable";

interface DashboardOrdersTableProps {
  orders: Order[];
}

export default function DashboardOrdersTable({
  orders,
}: DashboardOrdersTableProps) {
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
      <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">
            Latest Orders
          </h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            Your 15 most recent orders
          </p>
        </div>
        <Link
          className="shrink-0 rounded-lg border border-brand-green px-3 py-1.5 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-brand-white"
          href="/admin/orders/all"
        >
          View all
        </Link>
      </div>
      <OrdersTable orders={orders} />
    </section>
  );
}
