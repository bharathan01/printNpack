import BackButton from "@/components/common/BackButton";
import AdminProductsTable from "@/components/products/AdminProductsTable";

export default function AllProductsPage() {
  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <BackButton
        className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
        href="/admin/products"
        iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
        label={<h1 className="text-2xl font-semibold group-hover:underline">All Products</h1>}
      />
      <AdminProductsTable showAll />
    </div>
  );
}
