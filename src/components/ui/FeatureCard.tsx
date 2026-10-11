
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
            className="
                group relative
                min-w-0 flex-1
                aspect-[2.05/1]
                overflow-hidden
                rounded-[22px]
                bg-neutral-100
            "
        >
            <Image
                src={feature.image}
                alt={feature.title}
                fill
                priority={false}
                className="
                    object-fit
                    transition-transform
                    duration-500
                    ease-out
                    group-hover:scale-[1.03]
                "
            />
        </div>
    );
}
