"use client";

import Link from "next/link";
import { useState } from "react";
import Pagination from "@/components/ui/Pagination";
import type { ProductActivity } from "@/types/analytics";

const PAGE_SIZE = 10;

interface ProductActivityTableProps {
  rows: ProductActivity[];
  fullPage?: boolean;
}

export default function ProductActivityTable({
  rows,
  fullPage = false,
}: ProductActivityTableProps) {
  const [page, setPage] = useState(1);
  const displayed = fullPage
    ? rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : rows.slice(0, PAGE_SIZE);
  const pages = Math.ceil(rows.length / PAGE_SIZE);

  return (
    <section className="rounded-xl border border-brand-border/30 bg-brand-white">
      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <h2 className="font-semibold text-brand-green">Product Activity</h2>
          <p className="text-sm text-brand-muted-green">
            Views, cart activity, checkout and orders.
          </p>
        </div>
        {!fullPage && (
          <Link
            className="rounded border border-brand-green px-3 py-1.5 text-sm text-brand-green"
            href="/admin/users-analytics/products"
          >
            View All
          </Link>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-250 w-full text-left text-sm">
          <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase text-brand-muted-green">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Views</th>
              <th className="p-3">Unique Visitors</th>
              <th className="p-3">Added to Cart</th>
              <th className="p-3">Checkout Reached</th>
              <th className="p-3">Successful Orders</th>
              <th className="p-3">Conversion Rate</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((row) => (
              <tr className="border-b border-brand-border/20" key={row.sku}>
                <td className="p-3 font-medium">{row.product}</td>
                <td className="p-3">{row.sku}</td>
                <td className="p-3">{row.views}</td>
                <td className="p-3">{row.uniqueVisitors}</td>
                <td className="p-3">{row.addedToCart}</td>
                <td className="p-3">{row.checkoutReached}</td>
                <td className="p-3">{row.successfulOrders}</td>
                <td className="p-3">
                  {((row.successfulOrders / row.views) * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {fullPage && <Pagination page={page} pages={pages} setPage={setPage} />}
    </section>
  );
}
