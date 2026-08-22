"use client";

import { Eye } from "lucide-react";
import { paymentStatusConfig } from "@/config/payment";
import type { Payment } from "@/types/payment";

interface PaymentTableProps {
  payments: Payment[];
  onView: (payment: Payment) => void;
}

export default function PaymentTable({ payments, onView }: PaymentTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-260 border-collapse text-left text-sm">
        <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
          <tr>
            <th className="px-5 py-3 font-semibold sm:px-6">Payment ID</th>
            <th className="px-5 py-3 font-semibold">Order ID</th>
            <th className="px-5 py-3 font-semibold">Customer</th>
            <th className="px-5 py-3 font-semibold">Amount</th>
            <th className="px-5 py-3 font-semibold">Method</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            <th className="px-5 py-3 font-semibold">Date</th>
            <th className="px-5 py-3 font-semibold sm:px-6">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-border/20">
          {payments.map((p) => (
            <tr className="text-brand-green hover:bg-brand-beige/10" key={p.id}>
              <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">{p.id}</td>
              <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">{p.orderId}</td>
              <td className="whitespace-nowrap px-5 py-4 font-medium">
                {p.customer.isRegistered ? p.customer.name : "Visitor"}
              </td>
              <td className="whitespace-nowrap px-5 py-4 font-medium">₹{p.amount.toLocaleString("en-IN")}</td>
              <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">{p.method}</td>
              <td className="whitespace-nowrap px-5 py-4">
                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${paymentStatusConfig[p.status].className}`}>
                  {p.status}
                </span>
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">
                {new Date(p.paymentDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
              </td>
              <td className="px-5 py-4 sm:px-6">
                <button
                  onClick={() => onView(p)}
                  className="p-1.5 text-brand-muted-green hover:text-brand-green hover:bg-brand-beige/40 rounded transition-colors"
                  title="View Details"
                  type="button"
                >
                  <Eye className="size-4.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {payments.length === 0 && (
        <p className="p-6 text-center text-sm text-brand-muted-green">No payments match your filters.</p>
      )}
    </div>
  );
}
