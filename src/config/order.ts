
import { OrderPaymentStatus, OrderStatus } from "@/types/order";

export const orderStatusStyles: Record<OrderStatus, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Processing: "bg-blue-100 text-blue-800",
  Shipped: "bg-indigo-100 text-indigo-800",
  Delivered: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-800",
  Returned: "bg-purple-100 text-purple-800",
};

export const paymentStatusStyles: Record<OrderPaymentStatus, string> = {
  Paid: "bg-emerald-100 text-emerald-800",
  Pending: "bg-amber-100 text-amber-800",
  Refunded: "bg-purple-100 text-purple-800",
  Failed: "bg-red-100 text-red-800",
};