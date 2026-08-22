import {
  CircleUserRound,
  LogIn,
  MousePointerClick,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";
import type { AnalyticsEventType, AnalyticsRange } from "@/types/analytics";

export const analyticsRanges: AnalyticsRange[] = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
  "Custom Date Range",
];
export const analyticsOverviewConfig = [
  { icon: Users, label: "Total Visitors", key: "visitors" },
  { icon: CircleUserRound, label: "Unique Visitors", key: "uniqueVisitors" },
  { icon: MousePointerClick, label: "Active Visitors", key: "activeVisitors" },
  { icon: UserPlus, label: "New User Accounts", key: "newAccounts" },
  { icon: LogIn, label: "Logged-in Users", key: "loggedInUsers" },
  { icon: UserCheck, label: "Returning Visitors", key: "returningVisitors" },
  { icon: UserMinus, label: "Deleted Accounts", key: "deletedAccounts" },
] as const;
export const analyticsChartConfig = {
  primary: "#063932",
  secondary: "#53605a",
  grid: "#c6c6c3",
} as const;
export const trackedAnalyticsEvents: AnalyticsEventType[] = [
  "new_visitor",
  "returning_visitor",
  "session_started",
  "page_viewed",
  "session_ended",
  "account_created",
  "user_logged_in",
  "user_logged_out",
  "product_viewed",
  "product_added_to_cart",
  "product_removed_from_cart",
  "product_reached_checkout",
  "product_ordered",
  "checkout_started",
  "payment_started",
  "payment_failed",
  "payment_successful",
  "order_completed",
];
