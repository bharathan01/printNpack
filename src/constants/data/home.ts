import { ProductListItem } from "@/types/client/page";
import { ClipboardList, PackageSearch, Truck } from "lucide-react";
import howItWorks_1 from "@/assets/hero/howitworks_1.png";
import howItWorks_2 from "@/assets/hero/howitworks_2.png";
import howItWorks_3 from "@/assets/hero/howitworks_3.png";

export const materials = [
  {
    id: 1,
    title: "Pure Electrolytic Copper",
    description:
      "99.9% oxygen-free electrolytic copper conductor delivering maximum electrical conductivity, minimal heat loss, and superior longevity.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Conductivity",
        value: "100% IACS",
      },
      {
        label: "Purity",
        value: "99.99%",
      },
      {
        label: "Best For",
        value: "Power Wiring",
      },
    ],
  },

  {
    id: 2,
    title: "Flame-Retardant Polycarbonate",
    description:
      "High-impact, heat-resistant engineering grade polymer engineered for modular switch faceplates, sockets, and distribution covers.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Rating",
        value: "UL94 V-0",
      },
      {
        label: "Impact",
        value: "High Toughness",
      },
      {
        label: "Best For",
        value: "Switch Plates",
      },
    ],
  },

  {
    id: 3,
    title: "Rigid Heavy-Duty PVC",
    description:
      "Crush-resistant, non-conductive electrical conduit offering high mechanical protection and resistance to moisture and acids.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Dielectric",
        value: "Non-Conductive",
      },
      {
        label: "Standard",
        value: "IEC 61386",
      },
      {
        label: "Best For",
        value: "Conduit Runs",
      },
    ],
  },

  {
    id: 4,
    title: "Galvanized Weatherproof Steel",
    description:
      "Corrosion-resistant powder-coated enclosure steel providing IP66 environmental ingress protection for indoor and outdoor panels.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Ingress",
        value: "IP66 Rated",
      },
      {
        label: "Coating",
        value: "Epoxy Powder",
      },
      {
        label: "Best For",
        value: "Distribution Panels",
      },
    ],
  },

  {
    id: 5,
    title: "Architectural Grade LED Modules",
    description:
      "High-efficiency solid-state LED chips delivering superior color rendering, low harmonic distortion, and 50,000+ hour operational lifespan.",
    image: "/images/materials.jpg",
    details: [
      {
        label: "Efficiency",
        value: "140 lm/W",
      },
      {
        label: "CRI",
        value: "> 90 Ra",
      },
      {
        label: "Best For",
        value: "Commercial Lighting",
      },
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Select Electrical Supplies",
    description:
      "Browse our comprehensive inventory of certified wiring, circuit breakers, modular accessories, and commercial fixtures.",
    icon: ClipboardList,
    image: howItWorks_1,
    featured: false,
  },
  {
    step: "02",
    title: "Specify Ratings & Volume",
    description:
      "Select amperage, wire gauges, voltage specifications, or request bulk contractor quantity pricing tailored to your job.",
    icon: PackageSearch,
    image: howItWorks_2,
    featured: true,
  },
  {
    step: "03",
    title: "Direct Job-Site Delivery",
    description:
      "Once confirmed, your order is inspected, packed securely, and dispatched directly to your job site or facility.",
    icon: Truck,
    image: howItWorks_3,
    featured: false,
  },
];

export const productList: ProductListItem[] = [
  {
    id: 1,
    name: "2.5mm² Twin & Earth Copper Cable (100m)",
    description:
      "High-grade electrolytic copper cable with dual PVC insulation for general power circuits.",
    price: 68.50,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 2,
    name: "Double Pole 32A Miniature Circuit Breaker",
    description:
      "Type C tripping curve with 10kA breaking capacity for dependable residential and commercial protection.",
    price: 18.25,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 3,
    name: "Modular 2-Gang Switch & 16A Socket Combo",
    description:
      "Flame-retardant matte polycarbonate faceplate with solid brass contact terminals.",
    price: 14.80,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 4,
    name: "100W IP66 Commercial LED Floodlight",
    description:
      "High-lumen outdoor security fixture with die-cast aluminum heat sink and surge protection.",
    price: 49.99,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 5,
    name: "Digital Auto-Ranging Multimeter (True RMS)",
    description:
      "Precision CAT III 1000V diagnostic meter for voltage, current, resistance, and continuity testing.",
    price: 79.00,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 6,
    name: "8-Way Weatherproof Distribution Board",
    description:
      "Surface-mounted din-rail enclosure with transparent door and integrated neutral/earth bars.",
    price: 36.50,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 7,
    name: "Heavy-Duty 25mm Rigid PVC Conduit (3m)",
    description:
      "High-impact non-conductive electrical conduit pipe for surface and concealed cable protection.",
    price: 6.20,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 8,
    name: "Smart Wi-Fi Touch Wall Dimmer Switch",
    description:
      "Smooth dimming control compatible with LED loads, smartphone app, and voice automation.",
    price: 28.50,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 9,
    name: "4-Core Armored SWA Underground Cable (50m)",
    description:
      "Steel wire armored heavy-duty power cable built for direct outdoor ground burial.",
    price: 145.00,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 10,
    name: "18W Slim Recessed LED Architectural Downlight",
    description:
      "Ultra-thin anti-glare ceiling fixture with selectable color temperature (3000K/4000K/6000K).",
    price: 12.90,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 11,
    name: "1000V VDE Insulated Electrician Tool Set",
    description:
      "6-piece ergonomic insulated screwdrivers and heavy-duty pliers certified for live wire safety.",
    price: 64.00,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
  {
    id: 12,
    name: "Industrial 3-Phase Socket Outlet 32A 415V",
    description:
      "IP67 splashproof industrial interlocked connector for heavy machinery and workshop power.",
    price: 32.00,
    image: "/images/wires_and_cables_cat_image.webp",
    href: "/products",
  },
];

export const faqs = [
  {
    id: "01",
    question: "Are your electrical products certified to international safety standards?",
    answer:
      "Yes. Every cable, breaker, switch, and luminaire in our catalog complies with international CE, UL, IEC, and RoHS safety regulations.",
  },
  {
    id: "02",
    question: "Do you offer wholesale trade pricing for licensed contractors?",
    answer:
      "Absolutely. Licensed electrical contractors, builders, and facility managers qualify for tiered trade pricing and dedicated project invoicing.",
  },
  {
    id: "03",
    question: "Can I request custom cable lengths or custom-configured panels?",
    answer:
      "Yes. We supply custom spools, precise wire cuts, and pre-wired distribution board assemblies tailored to your single-line schematics.",
  },
  {
    id: "04",
    question: "What warranties do you provide on electrical equipment?",
    answer:
      "All products carry full manufacturer warranties ranging from 1 to 5 years, with hassle-free replacements on defective equipment.",
  },
  {
    id: "05",
    question: "How fast is job-site and warehouse delivery?",
    answer:
      "We stock thousands of core electrical parts for same-day dispatch, offering express direct-to-site delivery to keep installations on schedule.",
  },
];

export const testimonials = [
  {
    id: 1,
    quote:
      "The copper cabling and circuit breakers were top-tier quality. Our commercial wiring passed initial city inspection on the first round with zero flags.",
    name: "David Miller",
    role: "Master Electrician",
    image: "/images/testimonials/emma.jpg",
  },
  {
    id: 2,
    quote:
      "VoltCraft is our primary distributor for commercial switchgear and panels. Reliable stock levels and prompt job-site deliveries keep our teams on schedule.",
    name: "Marcus Vance",
    role: "Electrical Contractor",
    image: "/images/testimonials/sarah.jpg",
  },
  {
    id: 3,
    quote:
      "Excellent commercial LED luminaires and modular switches. The mechanical feel of the switch plates is solid, and their technical support team was spot on.",
    name: "Sarah Lin",
    role: "Facility Operations Manager",
    image: "/images/testimonials/maria.jpg",
  },
  {
    id: 4,
    quote:
      "From heavy-duty armored underground cables to precision digital multimeters, every item arrived in pristine condition with all compliance spec sheets.",
    name: "Alex Rivera",
    role: "Infrastructure Engineer",
    image: "/images/testimonials/jessica.jpg",
  },
];
