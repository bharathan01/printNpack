"use client";

import { Plus, Trash2 } from "lucide-react";
export type SizeRow = { name: string; dimensions: string; bestFor: string };
interface ProductSizeChartProps {
  sizes: SizeRow[];
  onChange: (sizes: SizeRow[]) => void;
}
export default function ProductSizeChart({
  sizes,
  onChange,
}: ProductSizeChartProps) {
  const update = (index: number, field: keyof SizeRow, value: string) =>
    onChange(
      sizes.map((size, sizeIndex) =>
        sizeIndex === index ? { ...size, [field]: value } : size,
      ),
    );
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">Size Chart</h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            Define product sizes and recommended use.
          </p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-brand-green px-3 py-2 text-sm font-semibold text-brand-green hover:bg-brand-green hover:text-brand-white"
          onClick={() =>
            onChange([...sizes, { name: "", dimensions: "", bestFor: "" }])
          }
          type="button"
        >
          <Plus className="size-4" />
          Add Size
        </button>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-170 text-left text-sm">
          <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase text-brand-muted-green">
            <tr>
              <th className="p-3">Size Name</th>
              <th className="p-3">Dimensions</th>
              <th className="p-3">Best For</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {sizes.map((size, index) => (
              <tr className="border-b border-brand-border/20" key={index}>
                {(["name", "dimensions", "bestFor"] as (keyof SizeRow)[]).map(
                  (field) => (
                    <td className="p-3" key={field}>
                      <input
                        className="w-full rounded-lg border border-brand-border/50 px-3 py-2 outline-none focus:border-brand-green"
                        onChange={(event) =>
                          update(index, field, event.target.value)
                        }
                        value={size[field]}
                      />
                    </td>
                  ),
                )}
                <td className="p-3">
                  <button
                    aria-label="Remove size"
                    className="p-2 text-red-600"
                    onClick={() =>
                      onChange(
                        sizes.filter((_, sizeIndex) => sizeIndex !== index),
                      )
                    }
                    type="button"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
