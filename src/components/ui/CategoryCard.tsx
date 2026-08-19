import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  title: string;
  image: string;
  href: string;
}

export default function CategoryCard({
  title,
  image,
  href,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="
        group
        flex
        min-w-[95px]
        flex-col
        items-center
        gap-2
        sm:min-w-32
      "
    >
      {/* Image */}
      <div
        className="
          relative
          aspect-square
          w-full
          overflow-hidden
          rounded-full
          bg-brand-beige
          flex
          items-center
          justify-center
        "
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes=""
          className="
            object-cover
            p-2
            transition-transform
            duration-300
            ease-out
            group-hover:scale-110
          "
        />
      </div>

      {/* Title */}
      <p
        className="
          caption
          whitespace-nowrap
          text-center
          text-brand-green-dark
          transition-colors
          duration-200
          group-hover:text-primary
        "
      >
        {title}
      </p>
    </Link>
  );
}
