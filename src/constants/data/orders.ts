import type { Order } from "@/types/order";

export const mockOrders: Order[] = [
  {
    id: "ORD-1284",
    customerName: "John Doe",
    items: [
      { productName: "Classic Kraft Mailer", quantity: 120, price: 2 },
      { productName: "Custom Printed Box", quantity: 4, price: 2 }
    ],
    total: 248,
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-08-22T10:30:00"
  },
  {
    id: "ORD-1283",
    customerName: "Jane Smith",
    items: [
      { productName: "Custom Printed Box", quantity: 50, price: 7.8 }
    ],
    total: 390,
    paymentStatus: "Pending",
    status: "Pending",
    date: "2026-08-22T09:15:00"
  },
  {
    id: "ORD-1282",
    customerName: "Robert Dow",
    items: [
      { productName: "Eco Shipping Bag", quantity: 200, price: 1.6 }
    ],
    total: 320,
    paymentStatus: "Paid",
    status: "Shipped",
    date: "2026-08-21T14:30:00"
  },
  {
    id: "ORD-1281",
    customerName: "Sarah Jenkins",
    items: [
      { productName: "Premium Gift Box", quantity: 75, price: 7 }
    ],
    total: 525,
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-08-20T16:20:00"
  },
  {
    id: "ORD-1280",
    customerName: "David Lee",
    items: [
      { productName: "Reusable Cotton Tote", quantity: 100, price: 4.8 }
    ],
    total: 480,
    paymentStatus: "Refunded",
    status: "Cancelled",
    date: "2026-08-20T12:10:00"
  },
  {
    id: "ORD-1279",
    customerName: "Michael Brown",
    items: [
      { productName: "Classic Kraft Mailer", quantity: 150, price: 1.9 }
    ],
    total: 285,
    paymentStatus: "Paid",
    status: "Shipped",
    date: "2026-08-19T09:00:00"
  },
  {
    id: "ORD-1278",
    customerName: "Priya Sharma",
    items: [
      { productName: "Custom Printed Box", quantity: 40, price: 7.8 }
    ],
    total: 312,
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-08-19T10:20:00"
  },
  {
    id: "ORD-1277",
    customerName: "Amit Patel",
    items: [
      { productName: "Eco Shipping Bag", quantity: 250, price: 1.5 }
    ],
    total: 375,
    paymentStatus: "Pending",
    status: "Pending",
    date: "2026-08-18T14:00:00"
  },
  {
    id: "ORD-1276",
    customerName: "Ravi Kumar",
    items: [
      { productName: "Premium Gift Box", quantity: 60, price: 7 }
    ],
    total: 420,
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-08-17T11:30:00"
  },
  {
    id: "ORD-1275",
    customerName: "Neha Gupta",
    items: [
      { productName: "Reusable Cotton Tote", quantity: 80, price: 4.8 }
    ],
    total: 384,
    paymentStatus: "Paid",
    status: "Shipped",
    date: "2026-08-16T09:45:00"
  },
  {
    id: "ORD-1274",
    customerName: "Suresh Reddy",
    items: [
      { productName: "Classic Kraft Mailer", quantity: 200, price: 1.8 }
    ],
    total: 360,
    paymentStatus: "Paid",
    status: "Processing",
    date: "2026-08-22T13:00:00"
  },
  {
    id: "ORD-1273",
    customerName: "Anjali Nair",
    items: [
      { productName: "Custom Printed Box", quantity: 80, price: 7.5 }
    ],
    total: 600,
    paymentStatus: "Refunded",
    status: "Returned",
    date: "2026-08-15T15:30:00"
  },
  {
    id: "ORD-1272",
    customerName: "Karthik Iyer",
    items: [
      { productName: "Eco Shipping Bag", quantity: 150, price: 1.6 }
    ],
    total: 240,
    paymentStatus: "Failed",
    status: "Cancelled",
    date: "2026-08-14T10:15:00"
  },
  {
    id: "ORD-1271",
    customerName: "Deepa Menon",
    items: [
      { productName: "Premium Gift Box", quantity: 50, price: 7 }
    ],
    total: 350,
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-08-13T12:00:00"
  },
  {
    id: "ORD-1270",
    customerName: "Visitor",
    items: [
      { productName: "Classic Kraft Mailer", quantity: 50, price: 2 }
    ],
    total: 100,
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-08-12T16:30:00"
  }
];

export interface TrendDataPoint {
  label: string;
  total: number;
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
  returned: number;
}

export const orderTrendsChartData: Record<"7 Days" | "Month" | "Year", TrendDataPoint[]> = {
  "7 Days": [
    { label: "Mon", total: 42, pending: 8, processing: 10, shipped: 12, delivered: 10, cancelled: 1, returned: 1 },
    { label: "Tue", total: 58, pending: 12, processing: 15, shipped: 18, delivered: 11, cancelled: 1, returned: 1 },
    { label: "Wed", total: 49, pending: 7, processing: 12, shipped: 15, delivered: 13, cancelled: 1, returned: 1 },
    { label: "Thu", total: 71, pending: 15, processing: 18, shipped: 22, delivered: 14, cancelled: 1, returned: 1 },
    { label: "Fri", total: 64, pending: 10, processing: 14, shipped: 20, delivered: 17, cancelled: 2, returned: 1 },
    { label: "Sat", total: 82, pending: 18, processing: 20, shipped: 25, delivered: 16, cancelled: 1, returned: 2 },
    { label: "Sun", total: 76, pending: 14, processing: 16, shipped: 24, delivered: 19, cancelled: 1, returned: 2 }
  ],
  Month: [
    { label: "Week 1", total: 198, pending: 35, processing: 48, shipped: 60, delivered: 45, cancelled: 6, returned: 4 },
    { label: "Week 2", total: 254, pending: 45, processing: 60, shipped: 82, delivered: 55, cancelled: 8, returned: 4 },
    { label: "Week 3", total: 221, pending: 38, processing: 52, shipped: 70, delivered: 50, cancelled: 6, returned: 5 },
    { label: "Week 4", total: 297, pending: 50, processing: 72, shipped: 95, delivered: 65, cancelled: 10, returned: 5 }
  ],
  Year: [
    { label: "Jan", total: 642, pending: 110, processing: 150, shipped: 200, delivered: 150, cancelled: 20, returned: 12 },
    { label: "Mar", total: 781, pending: 130, processing: 180, shipped: 240, delivered: 190, cancelled: 25, returned: 16 },
    { label: "May", total: 698, pending: 120, processing: 160, shipped: 220, delivered: 165, cancelled: 22, returned: 11 },
    { label: "Jul", total: 854, pending: 145, processing: 200, shipped: 270, delivered: 200, cancelled: 24, returned: 15 },
    { label: "Sep", total: 913, pending: 155, processing: 210, shipped: 290, delivered: 220, cancelled: 23, returned: 15 },
    { label: "Nov", total: 1042, pending: 180, processing: 240, shipped: 330, delivered: 245, cancelled: 30, returned: 17 }
  ]
};
