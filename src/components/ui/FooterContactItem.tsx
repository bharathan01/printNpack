interface FooterContactItemProps {
  icon: React.ReactNode;
  text: string;
}



export function FooterContactItem({ icon, text }: FooterContactItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div
        className="
          flex
          h-12
          w-12
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-brand-beige
          text-brand-green-dark
        "
      >
        {icon}
      </div>

      <p className="body-md pt-3 text-brand-white-muted">{text}</p>
    </div>
  );
}
