import { notFound } from "next/navigation";
import BackButton from "@/components/common/BackButton";
import ProductAddForm from "@/components/ProductAdd/ProductAddForm";
import { adminProducts } from "@/constants/data/admin-products";

export default async function EditProductPage({
  params,
}: PageProps<"/admin/products/[productId]/edit">) {
  const { productId } = await params;
  const product = adminProducts.find(
    (item) => item.id === decodeURIComponent(productId),
  );
  if (!product) notFound();
  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <BackButton
        className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
        href={`/admin/products/${encodeURIComponent(product.id)}`}
        iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
        label={
          <h1 className="text-2xl font-semibold group-hover:underline">
            Edit Product
          </h1>
        }
      />
      <ProductAddForm product={product} />
    </div>
  );
}
