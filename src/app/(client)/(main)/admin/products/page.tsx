import StatCard from "@/components/common/StatCard";
import AdminProductsTable from "@/components/products/AdminProductsTable";
import TopSellingProductsChart from "@/components/products/TopSellingProductsChart";
import { productStats } from "@/config/admin-products";

export default function AdminProduct() {
  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {productStats.map((stat) => (
          <StatCard {...stat} key={stat.label} />
        ))}
      </section>
      <TopSellingProductsChart />
      <AdminProductsTable />
    </div>
  );
}
