import type { PaymentStatus, PaymentDateRange, PaymentMethod } from "@/types/payment";

export const paymentDateRanges: PaymentDateRange[] = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
  "Custom Date Range",
];

export const paymentMethods: PaymentMethod[] = [
  "UPI",
  "Card",
  "Net Banking",
  "Wallet",
  "Cash on Delivery",
];

export const paymentStatusConfig: Record<PaymentStatus, { className: string }> = {
  Pending: { className: "bg-amber-100 text-amber-800" },
  Processing: { className: "bg-blue-100 text-blue-800" },
  Successful: { className: "bg-emerald-100 text-emerald-800" },
  Failed: { className: "bg-red-100 text-red-800" },
  Cancelled: { className: "bg-brand-beige-dark text-brand-muted-green" },
  Refunded: { className: "bg-purple-100 text-purple-800" },
  "Partially Refunded": { className: "bg-violet-100 text-violet-800" },
};

export const paymentChartConfig = {
  successColor: "#063932",
  refundColor: "#dc2626",
  pendingColor: "#d97706",
  failedColor: "#dc2626",
  gridColor: "#c6c6c3",
  mutedColor: "#53605a",
} as const;
