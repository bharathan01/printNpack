import { dashboardStats } from "@/config/dashboard";
import LatestOrdersTable from "@/components/dashboard/LatestOrdersTable";
import OrdersChart from "@/components/dashboard/OrdersChart";
import StatCard from "@/components/common/StatCard";
import UsersChart from "@/components/dashboard/UsersChart";

export default function Dashbaord() {
  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard {...stat} key={stat.label} />
        ))}
      </section>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <OrdersChart />
        <UsersChart />
      </section>
      <LatestOrdersTable />
    </div>
  );
}
