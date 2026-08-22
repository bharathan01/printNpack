import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  className?: string;
};

export default function StatCard({
  icon: Icon,
  label,
  value,
  className,
}: StatCardProps) {
  return (
    <article
      className={`rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6 ${className ?? ""}`}
    >
      <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
      </div>

      <p className="text-sm font-medium text-brand-muted-green">
        {label}
      </p>

      <p className="mt-1 text-3xl font-semibold tracking-tight text-brand-green">
        {value}
      </p>
    </article>
  );
}