import type {
  ActivityPoint,
  AnalyticsRange,
  FunnelStage,
  PageActivity,
  PagePoint,
  ProductActivity,
  RecentActivity,
} from "@/types/analytics";

const rangeMultipliers: Record<AnalyticsRange, number> = {
  Today: 0.18,
  "Last 7 Days": 1,
  "Last 30 Days": 4.1,
  "This Month": 4.4,
  "Custom Date Range": 1.7,
};
const numberFormat = new Intl.NumberFormat("en-US");
const productNames = [
  "Classic Kraft Mailer",
  "Custom Printed Box",
  "Eco Shipping Bag",
  "Premium Gift Box",
  "Reusable Cotton Tote",
  "Food-Safe Paper Bag",
  "Rigid Display Box",
  "Compostable Mailer",
  "Paper Handle Bag",
  "Corrugated Shipping Box",
  "Luxury Magnetic Box",
  "Recycled Document Sleeve",
  "Kraft Stand-up Pouch",
  "Window Bakery Box",
  "Mailer Box Small",
  "Mailer Box Large",
  "Tissue Paper Pack",
  "Bubble Mailer",
  "Paper Cup Holder",
  "Custom Sticker Sheet",
  "Cotton Drawstring Bag",
  "Bottle Gift Box",
  "Flat Paper Bag",
  "Retail Carry Bag",
  "Printed Thank-you Card",
];
const pageNames = [
  "Home",
  "Products",
  "Product Details",
  "Cart",
  "Checkout",
  "Order Success",
  "About",
  "Contact",
  "FAQ",
  "Shipping",
  "Returns",
  "Privacy",
  "Terms",
  "Login",
  "Account",
  "Orders",
  "Wishlist",
  "Categories",
  "Custom Packaging",
  "Materials",
  "Sustainability",
  "Blog",
];

export const getOverview = (range: AnalyticsRange) => {
  const multiplier = rangeMultipliers[range];
  const amount = (value: number) =>
    numberFormat.format(Math.round(value * multiplier));
  return {
    visitors: amount(12840),
    uniqueVisitors: amount(9470),
    activeVisitors: amount(682),
    newAccounts: amount(438),
    loggedInUsers: amount(3680),
    returningVisitors: amount(5420),
    deletedAccounts: amount(24),
  };
};

export const getFunnel = (range: AnalyticsRange): FunnelStage[] => {
  const multiplier = rangeMultipliers[range];
  const values = [12840, 9320, 4210, 1834, 1490, 118, 1184];
  return [
    "Website Visitors",
    "Product Views",
    "Added to Cart",
    "Checkout Started",
    "Payment Started",
    "Payment Failed",
    "Successful Orders",
  ].map((label, index) => ({
    label,
    visitors: Math.round(values[index] * multiplier),
    conversionRate:
      index === 0
        ? 100
        : Math.round((values[index] / values[index - 1]) * 1000) / 10,
  }));
};

export const getProductGraph = (range: AnalyticsRange): ActivityPoint[] => {
  const multiplier = rangeMultipliers[range];
  return productNames
    .slice(0, 5)
    .map((label, index) => ({
      label,
      views: Math.round((1920 - index * 210) * multiplier),
      addToCart: Math.round((612 - index * 62) * multiplier),
      checkout: Math.round((238 - index * 22) * multiplier),
      orders: Math.round((184 - index * 17) * multiplier),
    }));
};
export const getPageGraph = (range: AnalyticsRange): PagePoint[] => {
  const multiplier = rangeMultipliers[range];
  return pageNames
    .slice(0, 6)
    .map((label, index) => ({
      label,
      views: Math.round((6430 - index * 720) * multiplier),
    }));
};
export const getProductActivity = (
  range: AnalyticsRange,
): ProductActivity[] => {
  const multiplier = rangeMultipliers[range];
  return productNames.map((product, index) => {
    const views = Math.round((1920 - index * 53) * multiplier);
    const successfulOrders = Math.round((184 - index * 5) * multiplier);
    return {
      product,
      sku: `SKU-${String(index + 1).padStart(4, "0")}`,
      views,
      uniqueVisitors: Math.round(views * 0.72),
      addedToCart: Math.round(views * 0.31),
      checkoutReached: Math.round(views * 0.12),
      successfulOrders,
    };
  });
};
export const getPageActivity = (range: AnalyticsRange): PageActivity[] => {
  const multiplier = rangeMultipliers[range];
  return pageNames.map((name, index) => ({
    name,
    url: index === 0 ? "/" : `/${name.toLowerCase().replaceAll(" ", "-")}`,
    totalViews: Math.round((6430 - index * 230) * multiplier),
    uniqueVisitors: Math.round((4910 - index * 177) * multiplier),
    averageTime: `${Math.max(1, 4 - Math.floor(index / 7))}m ${12 + index}s`,
    exitRate: `${18 + index * 1.4}%`,
  }));
};
export const recentActivities: RecentActivity[] = [
  {
    id: "evt-1",
    visitor: "Bharathan",
    event: "viewed",
    subject: "Cardboard Box XL",
    timestamp: "Today, 10:42 AM",
    eventType: "product_viewed",
  },
  {
    id: "evt-2",
    visitor: "Visitor #A82F",
    event: "viewed",
    subject: "the Products page",
    timestamp: "Today, 10:37 AM",
    eventType: "page_viewed",
  },
  {
    id: "evt-3",
    visitor: "John",
    event: "added",
    subject: "Paper Cover to cart",
    timestamp: "Today, 10:31 AM",
    eventType: "product_added_to_cart",
  },
  {
    id: "evt-4",
    visitor: "Visitor #B123",
    event: "started",
    subject: "checkout",
    timestamp: "Today, 10:25 AM",
    eventType: "checkout_started",
  },
  {
    id: "evt-5",
    visitor: "Sarah",
    event: "successfully placed",
    subject: "an order",
    timestamp: "Today, 10:18 AM",
    eventType: "order_completed",
  },
  {
    id: "evt-6",
    visitor: "Visitor #C55D",
    event: "started",
    subject: "payment",
    timestamp: "Today, 10:11 AM",
    eventType: "payment_started",
  },
  {
    id: "evt-7",
    visitor: "Mia Taylor",
    event: "created",
    subject: "an account",
    timestamp: "Today, 10:06 AM",
    eventType: "account_created",
  },
  {
    id: "evt-8",
    visitor: "Liam Thompson",
    event: "logged in",
    subject: "to their account",
    timestamp: "Today, 9:54 AM",
    eventType: "user_logged_in",
  },
  {
    id: "evt-9",
    visitor: "Visitor #D913",
    event: "removed",
    subject: "Eco Shipping Bag from cart",
    timestamp: "Today, 9:48 AM",
    eventType: "product_removed_from_cart",
  },
  {
    id: "evt-10",
    visitor: "Olivia Martin",
    event: "experienced",
    subject: "a payment failure",
    timestamp: "Today, 9:41 AM",
    eventType: "payment_failed",
  },
];
