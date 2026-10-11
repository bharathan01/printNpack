import { PopularProduct } from "@/types/client/page";

import product_1 from "@/assets/products/7kt_meter_cat_image.webp"
import product_2 from "@/assets/products/ac_vfd_drive_cat_image.webp"
import product_3 from "@/assets/products/switches_and_sockets_cat_image.webp"
import product_4 from "@/assets/products/accl_cat_image.webp"
import product_5 from "@/assets/products/bag-1.jpg"
import product_6 from "@/assets/products/bag-1.jpg"
import product_7 from "@/assets/products/bag-1.jpg"
import product_8 from "@/assets/products/bag-1.jpg"
import product_9 from "@/assets/products/bag-1.jpg"
import product_10 from "@/assets/products/mpcb__cat_image.webp"

export const popularProducts: PopularProduct[] = [
  {
    id: 1,
    name: "Pure Copper Cable 2.5mm²",
    subtitle: "Heavy-Duty 100m Roll",
    description:
      "Dual-layer PVC insulated electrolytic copper wire for residential and commercial circuits.",
    price: 68,
    image: product_1,
    badge: "Best Seller",
    href: "/product/copper-cable",
    category: "Wiring & Cables",
  },
  {
    id: 2,
    name: "Modular 2-Gang Switch Plate",
    subtitle: "Modern Series",
    description:
      "Flame-retardant polycarbonate plate with solid brass contacts and surge safety.",
    price: 14,
    image: product_2,
    badge: "Popular",
    href: "/product/copper-cable",
    category: "Switches & Sockets",
  },
  {
    id: 3,
    name: "Miniature Circuit Breaker 32A",
    subtitle: "Dual Pole Series",
    description:
      "10kA high breaking capacity MCB with thermal-magnetic overcurrent protection.",
    price: 18,
    image: product_3,
    href: "/product/copper-cable",
    category: "Circuit Protection",
  },
  {
    id: 4,
    name: "Commercial LED Floodlight 100W",
    subtitle: "IP66 High Output",
    description:
      "Die-cast aluminum luminaire with high lumen efficiency for outdoor job sites.",
    price: 52,
    image: product_4,
    badge: "New",
    href: "/product/copper-cable",
    category: "Lighting & Luminaires",
  },
  {
    id: 5,
    name: "Digital Auto-Ranging Multimeter",
    subtitle: "Pro Diagnostics",
    description:
      "True RMS CAT III 1000V handheld testing instrument for electricians and technicians.",
    price: 79,
    image: product_1,
    href: "/product/copper-cable",
    category: "Tools & Testers",
  },
  {
    id: 6,
    name: "8-Way Weatherproof Distribution Box",
    subtitle: "Enclosure Series",
    description:
      "IP65 surface-mounted din-rail breaker enclosure with earth and neutral terminal bars.",
    price: 38,
    image: product_2,
    href: "/product/copper-cable",
    category: "Circuit Protection",
  },
  {
    id: 7,
    name: "Armored SWA Cable 4-Core",
    subtitle: "Underground Power",
    description: "Steel wire armored cable engineered for harsh direct-burial environments.",
    price: 145,
    image: product_3,
    href: "/product/copper-cable",
    category: "Wiring & Cables",
  },
  {
    id: 8,
    name: "Smart Wi-Fi Touch Wall Dimmer",
    subtitle: "Smart Automation",
    description:
      "Sleek glass touch panel supporting app scheduling, voice control, and LED dimming.",
    price: 29,
    image: product_4,
    href: "/product/copper-cable",
    category: "Switches & Sockets",
  },
  {
    id: 9,
    name: "18W Ultra-Slim LED Downlight",
    subtitle: "Architectural Range",
    description:
      "Low-profile anti-glare recessed ceiling fixture with selectable color temperature.",
    price: 16,
    image: product_1,
    href: "/product/copper-cable",
    category: "Lighting & Luminaires",
  },
  {
    id: 10,
    name: "1000V VDE Insulated Tool Set",
    subtitle: "Electrician Safety",
    description:
      "Certified high-voltage ergonomic screwdrivers and pliers for live electrical work.",
    price: 64,
    image: product_10,
    href: "/product/copper-cable",
    category: "Tools & Testers",
  },
];
