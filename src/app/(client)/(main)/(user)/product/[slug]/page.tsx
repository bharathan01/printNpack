import { notFound } from "next/navigation";

import ProductDetailsSection from "@/components/productDetails/ProductDetailsSection";
import { products } from "@/constants/data/products";
import SizeChartSection from "@/components/productDetails/SizeChartSection";
import BagFeaturesSection from "@/components/productDetails/BagFeaturesSection";
import PrintedBagExamplesSection from "@/components/productDetails/PrintedBagExamplesSection";
import ProductFaqSection from "@/components/productDetails/ProductFaqSection";
import RelatedProductsSection from "@/components/productDetails/RelatedProductsSection";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((product) => product.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <ProductDetailsSection product={product} />;
      <BagFeaturesSection />
      <SizeChartSection />
      <PrintedBagExamplesSection />
      <ProductFaqSection />
      <RelatedProductsSection />
    </>
  );
}
