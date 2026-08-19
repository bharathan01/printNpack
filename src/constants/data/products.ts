import {
  Recycle,
  Palette,
  PackageCheck,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";

import bag1 from "@/assets/products/bag-1.jpg";
import bag2 from "@/assets/products/bag-2.jpg";
import bag3 from "@/assets/products/bag-3.jpg";
import bag4 from "@/assets/products/bag-4.jpg";

export const services = [
  {
    id: 1,
    title: "Free Shipping",
    description: "On orders over $75",
    icon: Truck,
  },
  {
    id: 2,
    title: "Secure Payment",
    description: "100% safe & secure",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Easy Returns",
    description: "30-day return policy",
    icon: RotateCcw,
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "We're here to help",
    icon: Headphones,
  },
];

export const categories = [
  "All Packaging",
  "Food Packaging",
  "Retail Packaging",
  "Eco-Friendly Packaging",
  "Shipping",
  "Hospitality Products",
];

export const products = [
  {
    id: 1,

    slug: "premium-custom-paper-bags",

    name: "Premium Custom Paper Bags",

    subtitle:
      "High-quality customizable paper bags for retail and premium packaging.",

    description:
      "Designed for businesses looking for durable and premium packaging. Available in multiple sizes, materials and custom printing options.",

    price: 0.85,

    unit: "piece",

    moq: 500,

    category: "Retail Packaging",

    images: [bag1, bag2, bag3, bag4],
  },

  {
    id: 2,

    slug: "kraft-shipping-box",

    name: "Kraft Shipping Box",

    subtitle: "Strong and sustainable packaging for shipping and logistics.",

    description:
      "Durable kraft boxes designed to protect products during storage and transportation.",

    price: 1.25,

    unit: "box",

    moq: 300,

    category: "Shipping",

    images: [bag1, bag2, bag3, bag4],
  },

  {
    id: 3,

    slug: "custom-food-packaging",

    name: "Custom Food Packaging",

    subtitle: "Safe and customizable packaging solutions for food businesses.",

    description:
      "Premium food packaging available with custom sizes, branding and printing options.",

    price: 0.65,

    unit: "piece",

    moq: 1000,

    category: "Food Packaging",
    images: [bag1, bag2, bag3, bag4],
  },
];

export const sizeChart = [
  {
    size: "Small",
    dimensions: `8" × 5" × 10"`,
    bestFor: "Café pastries, small retail items, deli portions",
  },
  {
    size: "Medium",
    dimensions: `10" × 6" × 12"`,
    bestFor: "Most popular — standard takeaway and retail orders",
  },
  {
    size: "Large",
    dimensions: `12" × 7" × 14"`,
    bestFor: "Larger orders, multi-item retail, catering",
  },
];

export const bagFeatures = [
  {
    icon: Recycle,
    title: "Eco-Friendly Materials",
    description: "Sustainable packaging options",
  },
  {
    icon: Palette,
    title: "Custom Printing",
    description: "Add your brand and design",
  },
  {
    icon: PackageCheck,
    title: "Strong & Durable",
    description: "Built to carry with confidence",
  },
  {
    icon: Truck,
    title: "Bulk Order Delivery",
    description: "Reliable delivery for your business",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description: "Consistent quality in every order",
  },
];
