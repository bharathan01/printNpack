import type { LucideIcon } from "lucide-react";

export type AnalyticsRange =
  | "Today"
  | "Last 7 Days"
  | "Last 30 Days"
  | "This Month"
  | "Custom Date Range";
export type AnalyticsStat = { icon: LucideIcon; label: string; value: string };
export type FunnelStage = {
  label: string;
  visitors: number;
  conversionRate: number;
};
export type ActivityPoint = {
  label: string;
  views: number;
  addToCart: number;
  checkout: number;
  orders: number;
};
export type PagePoint = { label: string; views: number };
export type ProductActivity = {
  product: string;
  sku: string;
  views: number;
  uniqueVisitors: number;
  addedToCart: number;
  checkoutReached: number;
  successfulOrders: number;
};
export type PageActivity = {
  name: string;
  url: string;
  totalViews: number;
  uniqueVisitors: number;
  averageTime: string;
  exitRate: string;
};
export type RecentActivity = {
  id: string;
  visitor: string;
  event: string;
  subject: string;
  timestamp: string;
  eventType: AnalyticsEventType;
};
export type AnalyticsEventType =
  | "new_visitor"
  | "returning_visitor"
  | "session_started"
  | "page_viewed"
  | "session_ended"
  | "account_created"
  | "user_logged_in"
  | "user_logged_out"
  | "product_viewed"
  | "product_added_to_cart"
  | "product_removed_from_cart"
  | "product_reached_checkout"
  | "product_ordered"
  | "checkout_started"
  | "payment_started"
  | "payment_failed"
  | "payment_successful"
  | "order_completed";
