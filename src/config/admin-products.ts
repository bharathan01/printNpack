import {
  Boxes,
  CircleOff,
  PackageCheck,
  PackageX,
  Warehouse,
} from "lucide-react";
import type { ProductStat, ProductStatus } from "@/types/admin-products";

export const productStats: ProductStat[] = [
  { icon: Boxes, label: "Total Products", value: "1,284" },
  { icon: PackageCheck, label: "In Stock", value: "1,128" },
  { icon: Warehouse, label: "Low Stock", value: "42" },
  { icon: PackageX, label: "Out of Stock", value: "18" },
  { icon: CircleOff, label: "Active / Inactive Products", value: "1,196 / 88" },
];

export const productChartConfig = {
  color: "#063932",
  gridColor: "#c6c6c3",
  mutedColor: "#53605a",
  title: "Top 5 selling products",
  description: "Products with the highest number of units sold.",
} as const;

export const productStatusConfig: Record<ProductStatus, { className: string }> =
  {
    Active: { className: "bg-emerald-100 text-emerald-800" },
    Inactive: { className: "bg-brand-beige-dark text-brand-muted-green" },
  };
