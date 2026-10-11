import { ProductCategory } from "@/types/client/page";

import material from "@/assets/hero/material.png";
import material_1 from "@/assets/hero/material_1.png";
import material_2 from "@/assets/hero/material_3.png";
import material_3 from "@/assets/hero/howitworks_2.png";
import material_4 from "@/assets/hero/material_4.png";
import material_5 from "@/assets/hero/material.png";

import category_1 from "@/assets/products/7kt_meter_cat_image.webp";
import category_2 from "@/assets/products/ac_vfd_drive_cat_image.webp";
import category_3 from "@/assets/products/accl_cat_image.webp";
import category_4 from "@/assets/products/compact_ac_fans_cat_image.webp";
import category_5 from "@/assets/products/mcb_cat_image.webp";
import category_6 from "@/assets/products/mccb_cat_image.webp";
import category_7 from "@/assets/products/mpcb__cat_image.webp";
import category_8 from "@/assets/products/mcb_cat_image.webp";
import category_10 from "@/assets/products/switches_and_sockets_cat_image.webp";
import category_11 from "@/assets/products/testing_and_measuring_Instrument_cat_image.webp";
import category_12 from "@/assets/products/usb_sockets_cat_image.webp";
import category_13 from "@/assets/products/wires_and_cables_cat_image.webp";

export const productCategories: ProductCategory[] = [
  {
    id: 1,
    title: "Copper & Armored Cables",
    subtitle: "COLLECTION",
    description:
      "Certified copper building wire, flexible cords, and industrial armored cables for safe power distribution.",
    image: material_1,
  },
  {
    id: 2,
    title: "Modular Switches & Sockets",
    subtitle: "COLLECTION",
    description:
      "Modern modular faceplates, weatherproof outdoor switches, and high-amperage industrial outlets.",
    image: material,
  },
  {
    id: 3,
    title: "Circuit Breakers & Protection",
    subtitle: "COLLECTION",
    description:
      "Miniature circuit breakers, RCCBs, surge protection devices, and heavy-duty distribution boards.",
    image: material_2,
  },
  {
    id: 4,
    title: "LED Commercial Luminaires",
    subtitle: "COLLECTION",
    description:
      "High-output LED floodlights, architectural slim downlights, and energy-saving industrial high bays.",
    image: material_3,
  },
  {
    id: 5,
    title: "Diagnostic Tools & Testers",
    subtitle: "COLLECTION",
    description:
      "True RMS multimeters, insulation testers, clamp meters, and certified 1000V VDE hand tools.",
    image: material_4,
  },
  {
    id: 6,
    title: "Smart Home & Automation",
    subtitle: "COLLECTION",
    description:
      "Intelligent Wi-Fi dimmers, smart relays, power monitors, and wireless building control systems.",
    image: material_5,
  },
];

export const productCatagory = [
  {
    id: 1,
    title: "Power Cables",
    image: category_11,
    href: "/products",
  },
  {
    id: 2,
    title: "Power Cables",
    image: category_12,
    href: "/products",
  },
  {
    id: 3,
    title: "Power Cables",
    image: category_13,
    href: "/products",
  },
  {
    id: 4,
    title: "Power Cables",
    image: category_10,
    href: "/products",
  },
  {
    id: 5,
    title: "Modular Switches",
    image: category_1,
    href: "/products",
  },
  {
    id: 6,
    title: "Circuit Breakers",
    image: category_2,
    href: "/products",
  },
  {
    id: 7,
    title: "LED Luminaires",
    image: category_3,
    href: "/products",
  },
  {
    id: 8,
    title: "Distribution Boards",
    image: category_4,
    href: "/products",
  },
  {
    id: 9,
    title: "Conduit & Trunking",
    image: category_5,
    href: "/products",
  },
  {
    id: 10,
    title: "Testing Instruments",
    image: category_7,
    href: "/products",
  },
  {
    id: 11,
    title: "Industrial Sockets",
    image: category_6,
    href: "/products",
  },
  {
    id: 12,
    title: "Surge Protectors",
    image: category_8,
    href: "/products",
  },
  {
    id: 13,
    title: "Smart Automation",
    image: category_1,
    href: "/products",
  },
];
