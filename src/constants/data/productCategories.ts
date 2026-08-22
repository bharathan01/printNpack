import { ProductCategory } from "@/types/client/page";

import material from "@/assets/hero/material.png";
import material_1 from "@/assets/hero/material_1.png";
import material_2 from "@/assets/hero/material_3.png";
import material_3 from "@/assets/hero/howitworks_2.png";
import material_4 from "@/assets/hero/material_4.png";
import material_5 from "@/assets/hero/material.png";

import category_1 from "@/assets/products/Corrugated.jpg";
import category_2 from "@/assets/products/Paper.jpg";
import category_3 from "@/assets/products/eco.jpg";
import category_4 from "@/assets/products/box.jpg";
import category_5 from "@/assets/products/food.jpg";
import category_6 from "@/assets/products/pizza.jpg";
import category_7 from "@/assets/products/Protective.jpg";
import category_8 from "@/assets/products/hero-packaging.png";
import category_10 from "@/assets/products/paperbag.png";

export const productCategories: ProductCategory[] = [
  {
    id: 1,
    title: "Premium Paper",
    subtitle: "COLLECTION",
    description:
      "Elegant paper packaging designed to create a premium unboxing experience for modern brands.",
    image: material,
  },
  {
    id: 2,
    title: "Industrial Kraft",
    subtitle: "COLLECTION",
    description:
      "Strong and durable kraft packaging solutions built for industrial and heavy-duty applications.",
    image: material_1,
  },
  {
    id: 3,
    title: "Structured Shopping",
    subtitle: "COLLECTION",
    description:
      "Rigid and luxurious shopping bags designed to give your customers a memorable brand experience.",
    image: material_2,
  },
  {
    id: 4,
    title: "Custom Inserts & Details",
    subtitle: "COLLECTION",
    description:
      "Tailored inserts, finishes and structural details designed to perfectly protect and present your products.",
    image: material_3,
  },
  {
    id: 5,
    title: "Custom Inserts & Details",
    subtitle: "COLLECTION",
    description:
      "Tailored inserts, finishes and structural details designed to perfectly protect and present your products.",
    image: material_4,
  },
  {
    id: 6,
    title: "Custom Inserts & Details",
    subtitle: "COLLECTION",
    description:
      "Tailored inserts, finishes and structural details designed to perfectly protect and present your products.",
    image: material_5,
  },
];

export const productCatagory = [
  {
    id: 1,
    title: "Paper Bags",
    image: category_10,
    href: "/products",
  },
  {
    id: 2,
    title: "Kraft Paper Bags",
    image: category_1,
    href: "/products",
  },
  {
    id: 3,
    title: "Flat Handle Bags",
    image: category_2,
    href: "/products",
  },
  {
    id: 4,
    title: "Twisted Handle Bags",
    image: category_3,
    href: "/products",
  },
  {
    id: 5,
    title: "Paper Boxes",
    image: category_4,
    href: "/products",
  },
  {
    id: 6,
    title: "Corrugated Boxes",
    image: category_5,
    href: "/products",
  },
  {
    id: 7,
    title: "Food Packaging",
    image: category_7,
    href: "/products",
  },
  {
    id: 8,
    title: "Pizza Box",
    image: category_6,
    href: "/products",
  },
  {
    id: 9,
    title: "Gift Boxes",
    image: category_8,
    href: "/products",
  },
  {
    id: 10,
    title: "Protective Packaging",
    image: category_1,
    href: "/products",
  },
];
