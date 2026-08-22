"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  href: string;
  label?: React.ReactNode;
  className?: string;
  iconClassName?: string;
}

export default function BackButton({ 
  href, 
  label = "Back", 
  className = "inline-flex items-center gap-2 text-sm font-medium text-brand-green transition-all hover:text-brand-green/80 hover:underline",
  iconClassName = "h-4 w-4 shrink-0"
}: BackButtonProps) {
  return (
    <Link
      href={href}
      className={className}
    >
      <ArrowLeft className={iconClassName} />
      {label && <span>{label}</span>}
    </Link>
  );
}
