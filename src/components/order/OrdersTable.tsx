"use client";

import { Eye } from "lucide-react";
import Link from "next/link";
import type { Order } from "@/types/order";
import { orderStatusStyles, paymentStatusStyles } from "@/config/order";

interface OrdersTableProps {
  orders: Order[];
}

export default function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-260 border-collapse text-left text-sm">
        <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
          <tr>
            <th className="px-5 py-3 font-semibold sm:px-6">Order ID</th>
            <th className="px-5 py-3 font-semibold">Customer</th>
            <th className="px-5 py-3 font-semibold">Products</th>
            <th className="px-5 py-3 font-semibold">Total</th>
            <th className="px-5 py-3 font-semibold">Payment</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            <th className="px-5 py-3 font-semibold">Date</th>
            <th className="px-5 py-3 font-semibold sm:px-6">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-border/20">
          {orders.map((order) => {
            const uniqueItems = order.items.length;
            const totalItemsQty = order.items.reduce((sum, item) => sum + item.quantity, 0);

            return (
              <tr className="text-brand-green hover:bg-brand-beige/10" key={order.id}>
                <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">{order.id}</td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">{order.customerName}</td>
                <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">{uniqueItems} {uniqueItems === 1 ? "product" : "products"} ({totalItemsQty} items)</td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">₹{order.total.toLocaleString("en-IN")}</td>
                <td className="whitespace-nowrap px-5 py-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${paymentStatusStyles[order.paymentStatus]}`}>{order.paymentStatus}</span></td>
                <td className="whitespace-nowrap px-5 py-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${orderStatusStyles[order.status]}`}>{order.status}</span></td>
                <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">{new Date(order.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                  <Link aria-label={`View ${order.id}`} className="inline-flex rounded p-1.5 text-brand-muted-green transition-colors hover:bg-brand-beige/40 hover:text-brand-green" href={`/admin/orders/${order.id}`} title="View Order">
                    <Eye className="size-4.5" />
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {orders.length === 0 && <p className="p-6 text-center text-sm text-brand-muted-green">No orders match your filters.</p>}
    </div>
  );
}
