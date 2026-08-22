import { PopularProduct } from "@/types/client/page";

import product_1 from "@/assets/products/bag-1.jpg"
import product_2 from "@/assets/products/bag-2.jpg"
import product_3 from "@/assets/products/bag-3.jpg"
import product_4 from "@/assets/products/bag-4.jpg"
import product_5 from "@/assets/products/bag-1.jpg"
import product_6 from "@/assets/products/bag-1.jpg"
import product_7 from "@/assets/products/bag-1.jpg"
import product_8 from "@/assets/products/bag-1.jpg"
import product_9 from "@/assets/products/bag-1.jpg"
import product_10 from "@/assets/products/bag-1.jpg"

export const popularProducts: PopularProduct[] = [
  {
    id: 1,
    name: "Premium Paper Bag",
    subtitle: "Luxury Packaging",
    description:
      "Premium quality paper bags designed to elevate your brand experience.",
    price: 111,
    image: product_1,
    badge: "Best Seller",
    href: "/product/kraft-shipping-box",
    category: "Food Packaging",
  },
  {
    id: 2,
    name: "Custom Kraft Box",
    subtitle: "Industrial Series",
    description:
      "Durable and customizable packaging for products of every size.",
    price: 89,
    image: product_2,
    badge: "Popular",
    href: "/product/kraft-shipping-box",
    category: "Food Packaging",
  },
  {
    id: 3,
    name: "Structured Shopping Bag",
    subtitle: "Premium Collection",
    description:
      "A refined packaging solution for luxury retail and modern brands.",
    price: 125,
    image: product_3,
    href: "/product/kraft-shipping-box",
    category: "Food Packaging",
  },
  {
    id: 4,
    name: "Custom Product Box",
    subtitle: "Signature Series",
    description:
      "Designed specifically around your product and brand identity.",
    price: 149,
    image: product_4,
    badge: "New",
    href: "/product/kraft-shipping-box",
    category: "Food Packaging",
  },
  {
    id: 5,
    name: "Luxury Gift Box",
    subtitle: "Gift Collection",
    description:
      "Elegant packaging made for memorable gifts and premium products.",
    price: 135,
    image: product_1,
    href: "/product/kraft-shipping-box",
    category: "Food Packaging",
  },
  {
    id: 6,
    name: "Eco Paper Packaging",
    subtitle: "Eco Collection",
    description:
      "Sustainable packaging without compromising on quality or style.",
    price: 95,
    image: product_2,
    href: "/product/kraft-shipping-box",
    category: "Eco-Friendly Packaging",
  },
  {
    id: 7,
    name: "Custom Mailer Box",
    subtitle: "Shipping Collection",
    description: "Strong and stylish mailer boxes built for modern e-commerce.",
    price: 105,
    image: product_3,
    href: "/product/kraft-shipping-box",
    category: "Eco-Friendly Packaging",
  },
  {
    id: 8,
    name: "Premium Rigid Box",
    subtitle: "Luxury Series",
    description:
      "High-end rigid packaging designed for a premium presentation.",
    price: 169,
    image: product_4,
    href: "/product/kraft-shipping-box",
    category: "Retail Packaging",
  },
  {
    id: 9,
    name: "Premium Rigid Box",
    subtitle: "Luxury Series",
    description:
      "High-end rigid packaging designed for a premium presentation.",
    price: 169,
    image: product_1,
    href: "/product/kraft-shipping-box",
    category: "Retail Packaging",
  },
  {
    id: 10,
    name: "Premium Rigid Box",
    subtitle: "Luxury Series",
    description:
      "High-end rigid packaging designed for a premium presentation.",
    price: 169,
    image: product_10,
    href: "/product/kraft-shipping-box",
    category: "Retail Packaging",
  },
];
