import type { LucideIcon } from "lucide-react";

export type DashboardPeriod = "7 Days" | "Month" | "Year";

export type ChartDataPoint = {
  label: string;
  orders?: number;
  users?: number;
};

export type OrderStatus = "Delivered" | "Pending" | "Shipped" | "Cancelled";

export type DashboardOrder = {
  id: string;
  product: string;
  quantity: number;
  price: string;
  status: OrderStatus;
};

export type DashboardStat = {
  icon: LucideIcon;
  label: string;
  value: string;
};
