import Image from "next/image";
import { Feature } from "@/types/client/page";

interface FeatureCardProps {
    feature: Feature;
}

export default function FeatureCard({
    feature,
}: FeatureCardProps) {
    return (
        <div
            className="group relative
                min-h-[175px]
                flex-1
                overflow-hidden
                rounded-[14px]
                bg-brand-beige
            "
        >
            {/* Content */}
            <div className="relative z-10 flex h-full min-h-[175px] flex-col  justify-between p-5">
                <div className="max-w-[55%]">
                    <h3 className="body-md-medium leading-[1.35] text-foreground">
                        {feature.title}
                    </h3>

                    <p className="mt-2 body-sm text-brand-muted-green">
                        {feature.description}
                    </p>
                </div>
            </div>

            {/* Image */}
            <div className="absolute inset-y-0 right-0 w-[50%]">
                <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="
                        object-contain
                        object-right-bottom
                        transition-transform
                        duration-500
                        group-hover:scale-105
                    "
                />
            </div>
        </div>
    );
}