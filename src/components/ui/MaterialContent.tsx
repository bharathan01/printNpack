interface MaterialContentProps {
  material: any;
  index: number;
  align?: "left" | "right" | "center";
}

export function MaterialContent({
  material,
  index,
  align = "left",
}: MaterialContentProps) {
  const alignment = {
    left: "text-left",
    right: "text-right",
    center: "text-center",
  };

  return (
    <div
      className={`
                w-full
                ${alignment[align]}
            `}
    >
      <span
        className="
                    text-[11px]
                    font-medium
                    tracking-[0.18em]
                    text-brand-muted-green
                "
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="mt-3 text-[28px] font-semibold text-brand-green-dark">
        {material.title}
      </h3>

      <p className="mt-3 max-w-[420px] body-sm leading-[1.7] text-brand-muted-green">
        {material.description}
      </p>

      <div
        className={`
                    mt-6
                    flex
                    gap-8

                    ${
                      align === "right"
                        ? "justify-end"
                        : align === "center"
                          ? "justify-center"
                          : ""
                    }
                `}
      >
        {material.details.map((detail:any) => (
          <div key={detail.label}>
            <p className="text-[9px] uppercase tracking-[0.15em] text-brand-muted-green">
              {detail.label}
            </p>

            <p className="mt-1 text-[12px] font-medium text-brand-green-dark">
              {detail.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
