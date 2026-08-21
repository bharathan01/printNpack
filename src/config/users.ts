import { UserMinus, UserPlus, Users } from "lucide-react";
import type { UserStat } from "@/types/users";

export const userStats: UserStat[] = [
  { icon: Users, label: "Total Users", value: "3,542" },
  { icon: UserPlus, label: "New Users in 7 Days", value: "377" },
  { icon: UserMinus, label: "Deleted Users", value: "2" },
];
