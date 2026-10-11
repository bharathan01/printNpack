import FAQSection from "@/components/home/FAQSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HeroSection from "@/components/home/HeroSection";
import MostPopularSection from "@/components/home/MostPopularSection";
import ProductCategorySection from "@/components/home/ProductCategorySection";
import ProductCategorySectionOld from "@/components/home/ProductCategorySectionOld";
import ProductListSection from "@/components/home/ProductListSection";
import ReadyToStartSection from "@/components/home/ReadyToStartSection";
import MaterialShowcaseSection from "@/components/home/MaterialExplainSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import EfficiencySection from "@/components/home/EfficiencySection";
import TrustedBySection from "@/components/home/TrustedBySection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ProductCategorySection />
      <MostPopularSection />
      <ProductListSection />
      <ProductCategorySectionOld />
      {/* <MaterialShowcaseSection /> */}
      <EfficiencySection />
      <TrustedBySection />
      <TestimonialsSection />
      <ReadyToStartSection />
      <FAQSection />
    </>
  );
}
