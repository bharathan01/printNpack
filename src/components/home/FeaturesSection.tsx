import { features } from "@/src/constants/data/features";
import FeatureCard from "../ui/FeatureCard";

export default function FeaturesSection() {
    return (
        <section className="w-full px-3 pt-20 pb-0 sm:px-5">
            <div className="mx-auto flex w-full  flex-col gap-4 md:flex-row">
                {features.map((feature) => (
                    <FeatureCard
                        key={feature.id}
                        feature={feature}
                    />
                ))}
            </div>
        </section>
    );
}