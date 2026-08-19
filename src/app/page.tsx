import Image from "next/image";
import HeroSection from "../components/home/HeroSection";
import FeaturesSection from "../components/home/FeaturesSection";
import ProductCategorySectionOld from "../components/home/ProductCategorySectionOld";
import ProductCategorySection from "../components/home/ProductCategorySection";
import MostPopularSection from "../components/home/MostPopularSection";
import MaterialExplainSection from "../components/home/MaterialExplainSection";
import ProductListSection from "../components/home/ProductListSection";
import ReadyToStartSection from "../components/home/ReadyToStartSection";
import FAQSection from "@/components/home/FAQSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductCategorySection />
      <FeaturesSection />
      <MostPopularSection />
      <ProductCategorySectionOld />
      <MaterialExplainSection />
      <ProductListSection />
      <ReadyToStartSection />
      <FAQSection />
    </>
  );
}
