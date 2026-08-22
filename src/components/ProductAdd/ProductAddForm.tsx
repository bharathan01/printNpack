"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProductBasicDetails from "./ProductBasicDetails";
import ProductFeatures from "./ProductFeatures";
import ProductSizeChart, { type SizeRow } from "./ProductSizeChart";
import ProductFaqs, { type Faq } from "./ProductFaqs";
import ImageUploader from "@/components/ui/ImageUploader";
import type { AdminProduct } from "@/types/admin-products";

const PRODUCT_ID = "#PRD-1009";

interface ProductAddFormProps { product?: AdminProduct }

export default function ProductAddForm({ product }: ProductAddFormProps) {
  const router = useRouter();
  const [features, setFeatures] = useState(
    Array.from({ length: 4 }, () => ({ title: "", description: "" })),
  );
  const [sizes, setSizes] = useState<SizeRow[]>([
    { name: "", dimensions: "", bestFor: "" },
  ]);
  const [faqs, setFaqs] = useState<Faq[]>([{ question: "", answer: "" }]);
  const [productImages, setProductImages] = useState<File[]>([]);
  const [exampleImages, setExampleImages] = useState<File[]>([]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!product && !productImages.length) return;
    router.push("/admin/products/all");
  };

  return (
    <form className="space-y-6" onSubmit={submit}>
      <ProductBasicDetails
        onImagesChange={setProductImages}
      defaults={product}
      productId={product?.id ?? PRODUCT_ID}
      />
      <ProductFeatures features={features} onChange={setFeatures} />
      <ProductSizeChart onChange={setSizes} sizes={sizes} />
      <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-brand-green">
          Example Product Images
        </h2>
        <p className="mt-1 text-sm text-brand-muted-green">
          Upload multiple reference images for this product.
        </p>
        <div className="mt-5">
          <ImageUploader label="Example Images" onChange={setExampleImages} />
        </div>
      </section>
      <ProductFaqs faqs={faqs} onChange={setFaqs} />
      <div className="flex justify-end gap-3">
        <button
          className="rounded-lg border border-brand-border/50 px-4 py-2 text-sm font-semibold text-brand-green hover:bg-brand-beige/50"
          onClick={() => router.back()}
          type="button"
        >
          Cancel
        </button>
        <button
          className="rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-brand-white hover:bg-brand-green/90"
          type="submit"
        >
          {product ? "Save Changes" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
