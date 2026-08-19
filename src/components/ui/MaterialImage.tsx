import Image from "next/image";

interface MaterialImageProps {
  material: any;
}

export function MaterialImage({ material }: MaterialImageProps) {
  return (
    <div
      className="
                relative
                h-[150px]
                w-[150px]
                shrink-0
                overflow-hidden
                rounded-full
                border-4
                border-brand-white
                bg-brand-beige
                shadow-md
                lg:h-[170px]
                lg:w-[170px]
            "
    >
      <Image
        src={material.image}
        alt={material.title}
        fill
        className="object-cover"
      />
    </div>
  );
}
