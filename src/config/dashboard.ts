import { Clock, PackagePlus, ShoppingBag, Users } from "lucide-react";
import type { DashboardStat, OrderStatus } from "@/types/dashboard";

export const dashboardStats: DashboardStat[] = [
  { icon: ShoppingBag, label: "Total Orders", value: "1,284" },
  { icon: Users, label: "Total Users", value: "3,542" },
  { icon: Clock, label: "Pending Orders", value: "42" },
  { icon: PackagePlus, label: "New Orders", value: "18" },
];

export const chartConfig = {
  color: "#063932",
  gridColor: "#c6c6c3",
  mutedColor: "#53605a",
  orders: { title: "Orders overview", description: "Orders received over time", dataKey: "orders", tooltipLabel: "Orders" },
  users: { title: "New users", description: "Registrations over time", dataKey: "users", tooltipLabel: "Users" },
} as const;

export const orderStatusConfig: Record<OrderStatus, { className: string }> = {
  Delivered: { className: "bg-emerald-100 text-emerald-800" },
  Pending: { className: "bg-amber-100 text-amber-800" },
  Shipped: { className: "bg-blue-100 text-blue-800" },
  Cancelled: { className: "bg-red-100 text-red-800" },
};
