import { ProductListItem } from "@/types/client/page";
import { ClipboardList, PackageSearch, Truck } from "lucide-react";
import howItWorks_1 from "@/assets/hero/howitworks_1.png";
import howItWorks_2 from "@/assets/hero/howitworks_2.png";
import howItWorks_3 from "@/assets/hero/howitworks_3.png";

export const materials = [
  {
    id: 1,
    title: "Premium Coated Paper",
    description:
      "Smooth, durable and refined paper designed to deliver a premium look and feel for high-end packaging.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Finish",
        value: "Smooth",
      },
      {
        label: "Weight",
        value: "250 GSM",
      },
      {
        label: "Best For",
        value: "Luxury Packaging",
      },
    ],
  },

  {
    id: 2,
    title: "Recycled Industrial Kraft",
    description:
      "Strong and sustainable kraft material with a natural texture, perfect for durable and eco-conscious packaging.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Finish",
        value: "Natural",
      },
      {
        label: "Strength",
        value: "High",
      },
      {
        label: "Best For",
        value: "Shipping Boxes",
      },
    ],
  },

  {
    id: 3,
    title: "Biodegradable PLA",
    description:
      "A modern biodegradable material created for environmentally responsible packaging without compromising quality.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Material",
        value: "Plant Based",
      },
      {
        label: "Eco Level",
        value: "100%",
      },
      {
        label: "Best For",
        value: "Food Packaging",
      },
    ],
  },

  {
    id: 4,
    title: "Textured Rigid Board",
    description:
      "Premium rigid board with a distinctive texture, offering exceptional structure and a sophisticated presentation.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Texture",
        value: "Embossed",
      },
      {
        label: "Durability",
        value: "Premium",
      },
      {
        label: "Best For",
        value: "Gift Boxes",
      },
    ],
  },

  {
    id: 5,
    title: "Corrugated Cardboard",
    description:
      "Lightweight yet strong corrugated material designed to protect products during storage and transportation.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Structure",
        value: "Multi Layer",
      },
      {
        label: "Protection",
        value: "High",
      },
      {
        label: "Best For",
        value: "Shipping",
      },
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Choose Your Packaging",
    description:
      "Browse our range of packaging products and select the size, material, and quantity that fits your business.",
    icon: ClipboardList,
    image: howItWorks_1,
    featured: false,
  },
  {
    step: "02",
    title: "Customize Your Order",
    description:
      "Add your branding, custom printing, specifications, and product requirements for a packaging solution made for you.",
    icon: PackageSearch,
    image: howItWorks_2,
    featured: true,
  },
  {
    step: "03",
    title: "We Deliver to You",
    description:
      "Once your order is ready, we carefully pack and deliver your products safely to your business or preferred location.",
    icon: Truck,
    image: howItWorks_3,
    featured: false,
  },
];

export const productList: ProductListItem[] = [
  {
    id: 1,
    name: "Pizza Boxes Ireland",
    description:
      "Custom printed and wholesale pizza boxes designed for restaurants and food businesses.",
    price: 0.45,
    image: "/images/paperbag.png",
    href: "/products/pizza-boxes",
  },
  {
    id: 2,
    name: "Pizza Boxes with Logo",
    description:
      "Custom printed branded pizza boxes to make your business stand out.",
    price: 0.65,
    image: "/images/paperbag.png",
    href: "/products/custom-pizza-boxes",
  },
  {
    id: 3,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 4,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 5,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 6,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 7,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 8,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 9,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 10,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 11,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
  {
    id: 12,
    name: "Paper Bags Ireland",
    description:
      "Printed and plain paper bags available in multiple sizes and finishes.",
    price: 0.55,
    image: "/images/paperbag.png",
    href: "/products/paper-bags",
  },
];

export const faqs = [
  {
    id: "01",
    question: "Is there a free plan available?",
    answer:
      "Yes. You can explore our products and services and get started with the options that best fit your packaging requirements.",
  },
  {
    id: "02",
    question: "Can I invite my team members?",
    answer:
      "Absolutely. You can invite your team members, assign roles, and collaborate efficiently throughout the process.",
  },
  {
    id: "03",
    question: "Does it integrate with other tools?",
    answer:
      "Yes. Our solutions can be adapted and integrated with the tools and workflows your business already uses.",
  },
  {
    id: "04",
    question: "Can I upgrade or downgrade my plan anytime?",
    answer:
      "Yes. You can update your requirements whenever your business needs change.",
  },
  {
    id: "05",
    question: "Is my project data secure?",
    answer:
      "Yes. We take security seriously and follow appropriate practices to help keep your project information protected.",
  },
];

export const testimonials = [
  {
    id: 1,
    quote:
      "The packaging quality exceeded our expectations. Everything arrived exactly as designed and gave our products a much more premium feel.",
    name: "Emma Rodriguez",
    role: "Boutique Owner",
    image: "/images/testimonials/emma.jpg",
  },
  {
    id: 2,
    quote:
      "Finally, a packaging partner that understands our brand. The customization process was simple, and the final result looked amazing.",
    name: "Sarah Chen",
    role: "Creative Director",
    image: "/images/testimonials/sarah.jpg",
  },
  {
    id: 3,
    quote:
      "The quality and attention to detail are incredible. Every order has been consistent, reliable, and perfectly suited to our business.",
    name: "Maria Santos",
    role: "Brand Manager",
    image: "/images/testimonials/maria.jpg",
  },
  {
    id: 4,
    quote:
      "From custom printing to delivery, the entire experience was smooth. Our customers immediately noticed the difference.",
    name: "Jessica Park",
    role: "E-commerce Founder",
    image: "/images/testimonials/jessica.jpg",
  },
];
