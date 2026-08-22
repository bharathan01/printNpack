"use client";

import ImageUploader from "@/components/ui/ImageUploader";
import {
  CATEGORY_OPTIONS,
  initialSubCategories,
} from "@/constants/data/categories";

interface ProductBasicDetailsProps {
  productId: string;
  onImagesChange: (files: File[]) => void;
  defaults?: { name?: string; category?: string; stock?: number; status?: string };
}
const inputClass =
  "mt-1.5 w-full rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green";

export default function ProductBasicDetails({
  productId,
  onImagesChange,
  defaults,
}: ProductBasicDetailsProps) {
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-brand-green">
        Product Details
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-brand-green">
          Product ID
          <input
            className={`${inputClass} bg-brand-beige/30`}
            readOnly
            value={productId}
          />
        </label>
        <label className="text-sm font-medium text-brand-green">
          Product Name
          <input className={inputClass} defaultValue={defaults?.name} name="name" required />
        </label>
        <label className="text-sm font-medium text-brand-green">
          Category
          <select className={inputClass} defaultValue={defaults?.category} name="category" required>
            <option value="">Select category</option>
            {defaults?.category && !CATEGORY_OPTIONS.includes(defaults.category) && <option value={defaults.category}>{defaults.category}</option>}
            {CATEGORY_OPTIONS.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-brand-green">
          Sub Category
          <select className={inputClass} name="subCategory" required>
            <option value="">Select sub category</option>
            {initialSubCategories.map((category) => (
              <option key={category.id}>{category.name}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-brand-green">
          Stock
          <input
            className={inputClass}
            min="0"
            defaultValue={defaults?.stock}
            name="stock"
            required
            type="number"
          />
        </label>
        <label className="text-sm font-medium text-brand-green">
          MOQ
          <input
            className={inputClass}
            min="1"
            name="moq"
            required
            type="number"
          />
        </label>
        <label className="text-sm font-medium text-brand-green">
          Customization Available
          <select className={inputClass} name="customization">
            <option>Yes</option>
            <option>No</option>
          </select>
        </label>
        <label className="text-sm font-medium text-brand-green">
          Status
          <select className={inputClass} defaultValue={defaults?.status} name="status">
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </label>
        <label className="text-sm font-medium text-brand-green sm:col-span-2">
          Description
          <textarea
            className={`${inputClass} min-h-28`}
            name="description"
            required
          />
        </label>
      </div>
      <div className="mt-6">
        <ImageUploader label="Product Images" onChange={onImagesChange} />
      </div>
    </section>
  );
}
