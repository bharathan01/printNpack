import UsersTable from "@/components/users/UsersTable";
import StatCard from "@/components/common/StatCard";
import { userStats } from "@/config/users";

export default function UserDetails() {
  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {userStats.map((stat) => (
          <StatCard {...stat} key={stat.label} />
        ))}
      </section>
      <UsersTable />
    </div>
  );
}
