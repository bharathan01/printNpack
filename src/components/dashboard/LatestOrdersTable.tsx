import Link from "next/link";
import { orderStatusConfig } from "@/config/dashboard";
import { latestOrders } from "@/constants/data/dashboard";

export default function LatestOrdersTable() {
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
      <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">
            Latest orders
          </h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            Your 10 most recent orders
          </p>
        </div>
        <Link
          className="shrink-0 rounded-lg border border-brand-green px-3 py-1.5 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-brand-white"
          href="/admin/orders"
        >
          View all
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-190 border-collapse text-left text-sm">
          <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
            <tr>
              <th className="px-5 py-3 font-semibold sm:px-6">Order ID</th>
              <th className="px-5 py-3 font-semibold">Product name</th>
              <th className="px-5 py-3 font-semibold">Quantity</th>
              <th className="px-5 py-3 font-semibold">Price</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold sm:px-6">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/20">
            {latestOrders.map((order) => (
              <tr className="text-brand-green" key={order.id}>
                <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">
                  {order.id}
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">
                  {order.product}
                </td>
                <td className="px-5 py-4">{order.quantity}</td>
                <td className="px-5 py-4 font-medium">{order.price}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${orderStatusConfig[order.status].className}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-4 sm:px-6">
                  <button
                    className="rounded-lg border border-brand-green px-3 py-1.5 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-brand-white"
                    type="button"
                  >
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
