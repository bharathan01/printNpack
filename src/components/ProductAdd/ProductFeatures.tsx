"use client";

interface ProductFeaturesProps {
  features: { title: string; description: string }[];
  onChange: (features: { title: string; description: string }[]) => void;
}
export default function ProductFeatures({
  features,
  onChange,
}: ProductFeaturesProps) {
  const update = (
    index: number,
    field: "title" | "description",
    value: string,
  ) =>
    onChange(
      features.map((feature, featureIndex) =>
        featureIndex === index ? { ...feature, [field]: value } : feature,
      ),
    );
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-brand-green">Feature Cards</h2>
      <p className="mt-1 text-sm text-brand-muted-green">
        Add four product highlights.
      </p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {features.map((feature, index) => (
          <div
            className="rounded-xl border border-brand-border/30 p-4"
            key={index}
          >
            <p className="text-sm font-semibold text-brand-green">
              Feature {index + 1}
            </p>
            <input
              className="mt-3 w-full rounded-lg border border-brand-border/50 px-3 py-2 text-sm outline-none focus:border-brand-green"
              onChange={(event) => update(index, "title", event.target.value)}
              placeholder="Title"
              value={feature.title}
            />
            <textarea
              className="mt-3 min-h-20 w-full rounded-lg border border-brand-border/50 px-3 py-2 text-sm outline-none focus:border-brand-green"
              onChange={(event) =>
                update(index, "description", event.target.value)
              }
              placeholder="Description"
              value={feature.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
