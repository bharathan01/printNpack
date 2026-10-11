"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import type { AdminProduct } from "@/types/admin-products";
import { productStatusConfig } from "@/config/admin-products";

interface ProductDetailsContentProps {
  product: AdminProduct;
}

export default function ProductDetailsContent({
  product,
}: ProductDetailsContentProps) {
  const router = useRouter();
  const handleDelete = () => {
    if (window.confirm(`Delete ${product.name}? This cannot be undone.`))
      router.push("/admin/products/all");
  };
  const productPath = `/admin/products/${encodeURIComponent(product.id)}`;
  const features = [
    "Strong and reliable",
    "Lightweight construction",
    "Customization ready",
    "Sustainably sourced",
  ];
  const sizes = [
    {
      name: "Small",
      dimensions: "20 × 15 × 8 cm",
      bestFor: "Small retail items",
    },
    {
      name: "Medium",
      dimensions: "30 × 20 × 12 cm",
      bestFor: "Everyday shipping",
    },
    {
      name: "Large",
      dimensions: "40 × 30 × 18 cm",
      bestFor: "Bulk or larger products",
    },
  ];
  const faqs = [
    {
      question: "Can this product be customized?",
      answer:
        "Yes, custom printing and branding are available for qualifying orders.",
    },
    {
      question: "What is the minimum order quantity?",
      answer: "The minimum order quantity is 50 units.",
    },
  ];
  const cardClass =
    "rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6";
  return (
    <>
      <section className={cardClass}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-5">
            <Image
              alt={product.name}
              className="size-28 rounded-xl object-cover"
              height={112}
              src={product.image}
              width={112}
            />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold text-brand-green">
                  {product.name}
                </h1>
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${productStatusConfig[product.status].className}`}
                >
                  {product.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-brand-muted-green">
                {product.id} · {product.category}
              </p>
              <p className="mt-4 max-w-2xl text-sm text-brand-muted-green">
                Durable, dependable packaging designed for secure storage,
                shipping, and a polished customer experience.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              className="inline-flex items-center gap-2 rounded-lg border border-brand-green px-3 py-2 text-sm font-semibold text-brand-green hover:bg-brand-green hover:text-brand-white"
              href={`${productPath}/edit`}
            >
              <Pencil className="size-4" />
              Edit
            </Link>
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
              onClick={handleDelete}
              type="button"
            >
              <Trash2 className="size-4" />
              Delete
            </button>
          </div>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-lg font-semibold text-brand-green">
            Inventory & Availability
          </h2>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm text-brand-muted-green">
            <div>
              <dt>Stock</dt>
              <dd className="mt-1 font-semibold text-brand-green">
                {product.stock} units
              </dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd className="mt-1 font-semibold text-brand-green">
                {product.price}
              </dd>
            </div>
            <div>
              <dt>MOQ</dt>
              <dd className="mt-1 font-semibold text-brand-green">50 units</dd>
            </div>
            <div>
              <dt>Customization</dt>
              <dd className="mt-1 font-semibold text-brand-green">Available</dd>
            </div>
          </dl>
        </section>
        <section className={cardClass}>
          <h2 className="text-lg font-semibold text-brand-green">
            Product Information
          </h2>
          <dl className="mt-5 space-y-3 text-sm text-brand-muted-green">
            <div className="flex justify-between gap-4">
              <dt>Category</dt>
              <dd className="font-medium text-brand-green">
                {product.category}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Sub Category</dt>
              <dd className="font-medium text-brand-green">
                Standard Packaging
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Product Status</dt>
              <dd className="font-medium text-brand-green">{product.status}</dd>
            </div>
          </dl>
        </section>
      </div>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">
          Product Images
        </h2>
        <div className="mt-5 flex flex-wrap gap-4">
          <Image
            alt={product.name}
            className="size-32 rounded-xl object-cover"
            height={128}
            src={product.image}
            width={128}
          />
          <Image
            alt={`${product.name} example`}
            className="size-32 rounded-xl object-cover"
            height={128}
            src="/images/Packaging.jpg"
            width={128}
          />
        </div>
      </section>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">
          Feature Cards
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              className="rounded-xl border border-brand-border/30 p-4"
              key={feature}
            >
              <h3 className="font-semibold text-brand-green">{feature}</h3>
              <p className="mt-2 text-sm text-brand-muted-green">
                Designed to deliver quality, convenience, and dependable
                performance.
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">Size Chart</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-150 text-left text-sm">
            <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase text-brand-muted-green">
              <tr>
                <th className="p-3">Size Name</th>
                <th className="p-3">Dimensions</th>
                <th className="p-3">Best For</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((size) => (
                <tr
                  className="border-b border-brand-border/20 text-brand-green"
                  key={size.name}
                >
                  <td className="p-3 font-medium">{size.name}</td>
                  <td className="p-3">{size.dimensions}</td>
                  <td className="p-3 text-brand-muted-green">{size.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">
          Example Product Images
        </h2>
        <div className="mt-5 flex flex-wrap gap-4">
          <Image
            alt={`${product.name} packaging example`}
            className="size-32 rounded-xl object-cover"
            height={128}
            src="/images/Packaging.jpg"
            width={128}
          />
          <Image
            alt={`${product.name} material example`}
            className="size-32 rounded-xl object-cover"
            height={128}
            src="/images/materials.jpg"
            width={128}
          />
        </div>
      </section>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">Product FAQs</h2>
        <div className="mt-5 space-y-4">
          {faqs.map((faq) => (
            <article
              className="rounded-xl border border-brand-border/30 p-4"
              key={faq.question}
            >
              <h3 className="font-semibold text-brand-green">{faq.question}</h3>
              <p className="mt-2 text-sm text-brand-muted-green">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
