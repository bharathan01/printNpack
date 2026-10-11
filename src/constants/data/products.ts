import {
  Recycle,
  Palette,
  PackageCheck,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";

import bag1 from "@/assets/products/wires_and_cables_cat_image.webp";
import bag2 from "@/assets/products/copper_2.png";
import bag3 from "@/assets/products/copper_3.png";
import bag4 from "@/assets/products/copper_1.png";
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
  "All Electrical",
  "Wiring & Cables",
  "Switches & Sockets",
  "Circuit Protection",
  "Lighting & Luminaires",
  "Tools & Testers",
];

export const products = [
  {
    id: 1,
    slug: "copper-cable",
    name: "Pure Copper Cable 2.5mm²",
    subtitle: "Heavy-duty 100m roll with flame-retardant dual PVC insulation.",
    description:
      "Engineered for residential and commercial power circuits. Manufactured from 99.9% oxygen-free electrolytic copper for maximum conductivity and minimal resistance.",
    price: 68.50,
    unit: "roll",
    moq: 1,
    category: "Wiring & Cables",
    images: [bag1, bag2, bag3, bag4],
  },
  {
    id: 2,
    slug: "copper-cable",
    name: "Heavy-Duty Electrical Junction & Enclosure Box",
    subtitle: "Weatherproof IP66 enclosure with knockouts and DIN-rail mount.",
    description:
      "Durable, flame-retardant electrical junction box built to protect connections and splitters in outdoor and industrial environments.",
    price: 24.50,
    unit: "box",
    moq: 1,
    category: "Circuit Protection",
    images: [bag1, bag2, bag3, bag4],
  },
  {
    id: 3,
    slug: "copper-cable",
    name: "Modular 2-Gang Switch & 16A Socket Combo",
    subtitle: "Polycarbonate faceplate with surge-protected brass terminals.",
    description:
      "Premium modular switch and socket designed for modern architectural aesthetics and long-lasting safety performance.",
    price: 14.80,
    unit: "piece",
    moq: 5,
    category: "Switches & Sockets",
    images: [bag1, bag2, bag3, bag4],
  },
];

export const sizeChart = [
  {
    size: "1.5 mm²",
    dimensions: "15A / 230V Rating",
    bestFor: "Lighting circuits, low-power fans, domestic control wiring",
  },
  {
    size: "2.5 mm²",
    dimensions: "20A / 230V Rating",
    bestFor: "Standard ring mains, wall sockets, residential AC units",
  },
  {
    size: "4.0 mm²",
    dimensions: "30A / 230-415V Rating",
    bestFor: "High-power kitchen appliances, water heaters, heavy sub-circuits",
  },
  {
    size: "6.0 mm²",
    dimensions: "40A / 415V Rating",
    bestFor: "Main service feeder lines, commercial HVAC, workshop distribution",
  },
];

export const bagFeatures = [
  {
    icon: ShieldCheck,
    title: "Safety Certified",
    description: "Fully compliant with IEC & UL standards",
  },
  {
    icon: Palette,
    title: "Custom Lengths",
    description: "Tailored cable spools and project cuts",
  },
  {
    icon: PackageCheck,
    title: "Pure Copper Core",
    description: "99.9% electrolytic oxygen-free copper",
  },
  {
    icon: Truck,
    title: "Direct Site Delivery",
    description: "Fast dispatch direct to your work site",
  },
  {
    icon: RotateCcw,
    title: "5-Year Warranty",
    description: "Guaranteed quality and performance",
  },
];

export const bagExamples = [
  {
    id: 1,
    image: bag1,
    alt: "Commercial electrical distribution board installation",
  },
  {
    id: 2,
    image: bag2,
    alt: "Modern modular wall switches and socket plate",
  },
  {
    id: 3,
    image: bag3,
    alt: "High-bay LED warehouse lighting installation",
  },
  {
    id: 4,
    image: bag4,
    alt: "Digital multimeter diagnostics and circuit testing",
  },
];

export const productFaqs = [
  {
    id: 1,
    question: "What is the minimum order quantity (MOQ)?",
    answer:
      "MOQ depends on the product category. Cables are supplied by the 100m roll or drum, while switches and breakers can be ordered individually or in contractor packs of 10.",
  },
  {
    id: 2,
    question: "Are technical specifications and compliance certificates provided?",
    answer:
      "Yes. Every product includes manufacturer data sheets, CE/IEC conformity declarations, and safety testing documentation.",
  },
  {
    id: 3,
    question: "Do you offer custom cable cuts and pre-configured distribution panels?",
    answer:
      "Yes. We offer precision cable cuts for heavy-gauge conductors and can pre-assemble DIN-rail breakers according to your single-line electrical drawings.",
  },
  {
    id: 4,
    question: "How quickly can items be delivered to active job sites?",
    answer:
      "Stock components are dispatched same-day, with next-day express job-site courier delivery available across all service zones.",
  },
  {
    id: 5,
    question: "Can contractors get trade credit and volume discounts?",
    answer:
      "Yes. Licensed electricians and contracting firms qualify for tiered volume pricing, trade credit accounts, and designated project managers.",
  },
  {
    id: 6,
    question: "How do I request a project bill-of-materials (BOM) quote?",
    answer:
      "Use the 'Get a Quote' button or submit your product requirements via our contact page. Our engineering sales team will provide an itemized quote within 24 hours.",
  },
];

export const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: "Pure Copper Cable 2.5mm² (100m Roll)",
    image: bag4,
    price: 68.50,
    quantity: 2,
    unit: "roll",
    variant: "Blue / Neutral",
  },
  {
    id: 2,
    name: "Modular 2-Gang Switch & 16A Socket",
    image: bag3,
    price: 14.80,
    quantity: 10,
    unit: "piece",
    variant: "Matte White",
  },
  {
    id: 3,
    name: "Heavy-Duty Electrical Junction & Enclosure Box",
    image: bag1,
    price: 24.50,
    quantity: 4,
    unit: "box",
    variant: "IP66 Weatherproof",
  },
];
