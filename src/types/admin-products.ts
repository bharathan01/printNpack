import type { LucideIcon } from "lucide-react";

export type ProductStat = {
  icon: LucideIcon;
  label: string;
  value: string;
};

export type ProductStatus = "Active" | "Inactive";
export type ProductChartPeriod = "7 Days" | "Week" | "Month" | "Custom Range";

export type TopSellingProduct = {
  name: string;
  sales: number;
};

export type AdminProduct = {
  id: string;
  image: string;
  name: string;
  stock: number;
  category: string;
  price: string;
  status: ProductStatus;
};
