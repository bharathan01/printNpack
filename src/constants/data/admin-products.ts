import type {
  AdminProduct,
  ProductChartPeriod,
  TopSellingProduct,
} from "@/types/admin-products";

export const productChartPeriods: ProductChartPeriod[] = [
  "7 Days",
  "Week",
  "Month",
  "Custom Range",
];

export const topSellingProducts: Record<
  ProductChartPeriod,
  TopSellingProduct[]
> = {
  "7 Days": [
    { name: "Kraft Mailer", sales: 132 },
    { name: "Printed Box", sales: 114 },
    { name: "Eco Bag", sales: 96 },
    { name: "Gift Box", sales: 82 },
    { name: "Cotton Tote", sales: 68 },
  ],
  Week: [
    { name: "Kraft Mailer", sales: 278 },
    { name: "Eco Bag", sales: 244 },
    { name: "Printed Box", sales: 218 },
    { name: "Gift Box", sales: 174 },
    { name: "Cotton Tote", sales: 151 },
  ],
  Month: [
    { name: "Kraft Mailer", sales: 1084 },
    { name: "Printed Box", sales: 982 },
    { name: "Eco Bag", sales: 914 },
    { name: "Gift Box", sales: 801 },
    { name: "Cotton Tote", sales: 716 },
  ],
  "Custom Range": [
    { name: "Kraft Mailer", sales: 421 },
    { name: "Eco Bag", sales: 366 },
    { name: "Printed Box", sales: 344 },
    { name: "Cotton Tote", sales: 285 },
    { name: "Gift Box", sales: 264 },
  ],
};

export const adminProducts: AdminProduct[] = [
  {
    id: "#PRD-1001",
    image: "/images/paperbag.png",
    name: "Classic Kraft Mailer",
    stock: 482,
    category: "Shipping",
    price: "$2.50",
    status: "Active",
  },
  {
    id: "#PRD-1002",
    image: "/images/Packaging.jpg",
    name: "Custom Printed Box",
    stock: 310,
    category: "Retail Packaging",
    price: "$7.80",
    status: "Active",
  },
  {
    id: "#PRD-1003",
    image: "/images/materials.jpg",
    name: "Eco Shipping Bag",
    stock: 92,
    category: "Eco-Friendly",
    price: "$1.60",
    status: "Active",
  },
  {
    id: "#PRD-1004",
    image: "/images/hero-packaging.png",
    name: "Premium Gift Box",
    stock: 38,
    category: "Gift Packaging",
    price: "$12.00",
    status: "Active",
  },
  {
    id: "#PRD-1005",
    image: "/images/hero-packaging-showcase.png",
    name: "Reusable Cotton Tote",
    stock: 0,
    category: "Reusable Bags",
    price: "$6.40",
    status: "Inactive",
  },
  {
    id: "#PRD-1006",
    image: "/images/paperbag.png",
    name: "Food-Safe Paper Bag",
    stock: 241,
    category: "Food Packaging",
    price: "$1.85",
    status: "Active",
  },
  {
    id: "#PRD-1007",
    image: "/images/Packaging.jpg",
    name: "Rigid Display Box",
    stock: 15,
    category: "Retail Packaging",
    price: "$15.50",
    status: "Inactive",
  },
  {
    id: "#PRD-1008",
    image: "/images/materials.jpg",
    name: "Compostable Mailer",
    stock: 126,
    category: "Eco-Friendly",
    price: "$3.20",
    status: "Active",
  },
];
