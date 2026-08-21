import { adminUsers } from "@/constants/data/users";

export default function UsersTable() {
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
      <div className="p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-brand-green">All users</h2>
        <p className="mt-1 text-sm text-brand-muted-green">
          Manage your customer accounts and order activity.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-230 border-collapse text-left text-sm">
          <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
            <tr>
              <th className="px-5 py-3 font-semibold sm:px-6">User ID</th>
              <th className="px-5 py-3 font-semibold">Name</th>
              <th className="px-5 py-3 font-semibold">Email</th>
              <th className="px-5 py-3 font-semibold">Phone Number</th>
              <th className="px-5 py-3 font-semibold">Orders</th>
              <th className="px-5 py-3 font-semibold">Total Spend</th>
              <th className="px-5 py-3 font-semibold sm:px-6">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/20">
            {adminUsers.map((user) => (
              <tr className="text-brand-green" key={user.id}>
                <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">{user.id}</td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">{user.name}</td>
                <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">{user.email}</td>
                <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">{user.phoneNumber}</td>
                <td className="px-5 py-4">{user.orderCount}</td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">{user.totalSpend}</td>
                <td className="px-5 py-4 sm:px-6">
                  <button className="rounded-lg border border-brand-green px-3 py-1.5 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-brand-white" type="button">
                    View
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
