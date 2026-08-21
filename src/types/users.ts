import type { LucideIcon } from "lucide-react";

export type UserStat = {
  icon: LucideIcon;
  label: string;
  value: string;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  orderCount: number;
  totalSpend: string;
};
