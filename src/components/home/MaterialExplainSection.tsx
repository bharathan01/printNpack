import { materials } from "@/constants/data/home";
import MaterialShowcaseItem from "../ui/MaterialShowcaseItem";


export default function MaterialShowcaseSection() {
    return (
        <section className="w-full overflow-hidden py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-16 text-center">
                    <h2 className="heading-2 text-brand-green-dark">
                        Material Showcase
                    </h2>

                    <p className="mx-auto mt-3 max-w-[500px] body-sm text-brand-muted-green">
                        Explore our carefully selected materials designed for
                        quality, durability and a premium packaging experience.
                    </p>
                </div>

                {/* Items */}
                <div className="space-y-20 lg:space-y-24">
                    {materials.map((material, index) => (
                        <MaterialShowcaseItem
                            key={material.id}
                            material={material}
                            index={index}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}