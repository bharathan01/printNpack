import { Feature } from "@/src/types/client/page";

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <div
      className="
        flex
        flex-1
        flex-col
        items-center
        justify-center
        rounded-[10px]
        bg-brand-beige
        px-5
        py-10
        text-center
        transition-all
        duration-300
      "
    >
      <div
        className="
          mb-3
          flex
          h-8
          w-8
          items-center
          justify-center
          rounded-full
          bg-brand-beige-dark
        "
      >
        <Icon size={40} strokeWidth={1.5} className="text-brand-green-dark" />
      </div>
      <h3
        className="
          heading-3
          text-foreground
        "
      >
        {feature.title}
      </h3>

      <p
        className="
          mt-2
          caption
          text-brand-muted-green
        "
      >
        {feature.description}
      </p>
    </div>
  );
}
