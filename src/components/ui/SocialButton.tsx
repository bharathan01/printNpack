import Link from "next/link";

interface SocialButtonProps {
  href: string;
  label: string;
  children: React.ReactNode;
}


export function SocialButton({ href, label, children }: SocialButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        bg-brand-beige
        text-brand-green-dark
        transition-all
        duration-300
        hover:scale-110
        hover:bg-brand-white
      "
    >
      {children}
    </Link>
  );
}
