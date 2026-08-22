import { StaticImageData } from "next/image";

export interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface ProductCategory {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: StaticImageData;
}
export interface PopularProduct {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  image: StaticImageData;
  badge?: string;
  brand?: string;
  href: string;
  category: string;
}

export interface ProductListItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  href: string;
}

export interface ProductDetailsProps {
  product: {
    name: string;
    subtitle?: string;
    description: string;
    price: number;
    moq: number;
    unit?: string;
    images: StaticImageData[];
    category?: string;
    slug?:string
  };
}

export interface CartItem {
  id: number;
  name: string;
  image: StaticImageData;
  price: number;
  quantity: number;
  unit: string;
  variant?: string;
}
