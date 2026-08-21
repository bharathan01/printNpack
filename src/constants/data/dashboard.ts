import type {
  ChartDataPoint,
  DashboardOrder,
  DashboardPeriod,
} from "@/types/dashboard";

export const dashboardPeriods: DashboardPeriod[] = ["7 Days", "Month", "Year"];

export const ordersChartData: Record<DashboardPeriod, ChartDataPoint[]> = {
  "7 Days": [
    { label: "Mon", orders: 42 },
    { label: "Tue", orders: 58 },
    { label: "Wed", orders: 49 },
    { label: "Thu", orders: 71 },
    { label: "Fri", orders: 64 },
    { label: "Sat", orders: 82 },
    { label: "Sun", orders: 76 },
  ],
  Month: [
    { label: "Week 1", orders: 198 },
    { label: "Week 2", orders: 254 },
    { label: "Week 3", orders: 221 },
    { label: "Week 4", orders: 297 },
  ],
  Year: [
    { label: "Jan", orders: 642 },
    { label: "Mar", orders: 781 },
    { label: "May", orders: 698 },
    { label: "Jul", orders: 854 },
    { label: "Sep", orders: 913 },
    { label: "Nov", orders: 1042 },
  ],
};

export const usersChartData: Record<DashboardPeriod, ChartDataPoint[]> = {
  "7 Days": [
    { label: "Mon", users: 34 },
    { label: "Tue", users: 49 },
    { label: "Wed", users: 38 },
    { label: "Thu", users: 61 },
    { label: "Fri", users: 55 },
    { label: "Sat", users: 73 },
    { label: "Sun", users: 67 },
  ],
  Month: [
    { label: "Week 1", users: 164 },
    { label: "Week 2", users: 207 },
    { label: "Week 3", users: 189 },
    { label: "Week 4", users: 243 },
  ],
  Year: [
    { label: "Jan", users: 512 },
    { label: "Mar", users: 634 },
    { label: "May", users: 587 },
    { label: "Jul", users: 743 },
    { label: "Sep", users: 821 },
    { label: "Nov", users: 908 },
  ],
};

export const latestOrders: DashboardOrder[] = [
  {
    id: "#ORD-1284",
    product: "Classic Kraft Mailer",
    quantity: 120,
    price: "$248.00",
    status: "Delivered",
  },
  {
    id: "#ORD-1283",
    product: "Custom Printed Box",
    quantity: 50,
    price: "$390.00",
    status: "Pending",
  },
  {
    id: "#ORD-1282",
    product: "Eco Shipping Bag",
    quantity: 200,
    price: "$320.00",
    status: "Shipped",
  },
  {
    id: "#ORD-1281",
    product: "Premium Gift Box",
    quantity: 75,
    price: "$525.00",
    status: "Delivered",
  },
  {
    id: "#ORD-1280",
    product: "Reusable Cotton Tote",
    quantity: 100,
    price: "$480.00",
    status: "Cancelled",
  },
  {
    id: "#ORD-1279",
    product: "Classic Kraft Mailer",
    quantity: 150,
    price: "$285.00",
    status: "Shipped",
  },
  {
    id: "#ORD-1278",
    product: "Custom Printed Box",
    quantity: 40,
    price: "$312.00",
    status: "Delivered",
  },
  {
    id: "#ORD-1277",
    product: "Eco Shipping Bag",
    quantity: 250,
    price: "$375.00",
    status: "Pending",
  },
  {
    id: "#ORD-1276",
    product: "Premium Gift Box",
    quantity: 60,
    price: "$420.00",
    status: "Delivered",
  },
  {
    id: "#ORD-1275",
    product: "Reusable Cotton Tote",
    quantity: 80,
    price: "$384.00",
    status: "Shipped",
  },
];
