import Image from "next/image";
import HeroSection from "../components/home/HeroSection";
import FeaturesSection from "../components/home/FeaturesSection";
import ProductCategorySectionOld from "../components/home/ProductCategorySectionOld";
import ProductCategorySection from "../components/home/ProductCategorySection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductCategorySection/>
      <FeaturesSection />
      <ProductCategorySectionOld/>
    </>
  );
}
