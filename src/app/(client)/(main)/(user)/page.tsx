import FAQSection from "@/components/home/FAQSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HeroSection from "@/components/home/HeroSection";
import MostPopularSection from "@/components/home/MostPopularSection";
import ProductCategorySection from "@/components/home/ProductCategorySection";
import ProductCategorySectionOld from "@/components/home/ProductCategorySectionOld";
import ProductListSection from "@/components/home/ProductListSection";
import ReadyToStartSection from "@/components/home/ReadyToStartSection";
import MaterialShowcaseSection from "@/components/home/MaterialExplainSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductCategorySection />
      <FeaturesSection />
      <MostPopularSection />
      <ProductCategorySectionOld />
      <MaterialShowcaseSection />
      <ProductListSection />
      <ReadyToStartSection />
      <FAQSection />
    </>
  );
}
