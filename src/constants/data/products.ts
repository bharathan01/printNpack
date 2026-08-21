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
import { CartItem } from "@/types/client/page";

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

export const bagExamples = [
  {
    id: 1,
    image: bag1,
    alt: "Custom printed Eclipse paper bag",
  },
  {
    id: 2,
    image: bag2,
    alt: "Content That Clicks printed paper bag",
  },
  {
    id: 3,
    image: bag3,
    alt: "Sweet Coffee Break printed paper bag",
  },
  {
    id: 4,
    image: bag4,
    alt: "Book Fair custom printed paper bag",
  },
];

export const productFaqs = [
  {
    id: 1,
    question: "What is the minimum order quantity?",
    answer:
      "The minimum order quantity varies depending on the product, size, material and customization requirements. MOQ details are shown on each product page.",
  },
  {
    id: 2,
    question: "Can I customize the product with my logo?",
    answer:
      "Yes. We offer custom printing and branding options for selected packaging products. You can contact us with your logo, artwork and quantity requirements.",
  },
  {
    id: 3,
    question: "What materials are available?",
    answer:
      "Depending on the product, we offer kraft paper, coated paper, recycled materials and other packaging options designed for different business needs.",
  },
  {
    id: 4,
    question: "How long does production and delivery take?",
    answer:
      "Production time depends on the order quantity and customization requirements. Once your requirements are confirmed, we will provide an estimated production and delivery timeline.",
  },
  {
    id: 5,
    question: "Can I request a custom size?",
    answer:
      "Yes. For bulk and custom orders, we can discuss different sizes, materials, printing and finishing options based on your packaging requirements.",
  },
  {
    id: 6,
    question: "How can I get a quote?",
    answer:
      "You can use the Get a Quote button on the product page and send us your required quantity, size and customization details. Our team will get back to you with pricing.",
  },
];

export const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: "Premium Custom Paper Bags",
    image: bag4,
    price: 0.85,
    quantity: 500,
    unit: "piece",
    variant: "Kraft Paper",
  },
  {
    id: 2,
    name: "Printed Flat Handle Bags",
    image: bag3,
    price: 0.95,
    quantity: 300,
    unit: "piece",
    variant: "Custom Print",
  },
  {
    id: 3,
    name: "Eco-Friendly Carry Bags",
    image: bag1,
    price: 0.75,
    quantity: 500,
    unit: "piece",
    variant: "Recycled Paper",
  },
];
