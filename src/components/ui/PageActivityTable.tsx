"use client";

import Link from "next/link";
import { useState } from "react";
import Pagination from "@/components/ui/Pagination";
import type { PageActivity } from "@/types/analytics";

const PAGE_SIZE = 10;

interface PageActivityTableProps {
  rows: PageActivity[];
  fullPage?: boolean;
}

export default function PageActivityTable({
  rows,
  fullPage = false,
}: PageActivityTableProps) {
  const [page, setPage] = useState(1);
  const displayed = fullPage
    ? rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : rows.slice(0, PAGE_SIZE);
  const pages = Math.ceil(rows.length / PAGE_SIZE);

  return (
    <section className="rounded-xl border border-brand-border/30 bg-brand-white">
      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <h2 className="font-semibold text-brand-green">Page Activity</h2>
          <p className="text-sm text-brand-muted-green">
            Visits and engagement by page.
          </p>
        </div>
        {!fullPage && (
          <Link
            className="rounded border border-brand-green px-3 py-1.5 text-sm text-brand-green"
            href="/admin/users-analytics/pages"
          >
            View All
          </Link>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-220 w-full text-left text-sm">
          <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase text-brand-muted-green">
            <tr>
              <th className="p-3">Page Name</th>
              <th className="p-3">Page URL</th>
              <th className="p-3">Total Views</th>
              <th className="p-3">Unique Visitors</th>
              <th className="p-3">Average Time on Page</th>
              <th className="p-3">Exit Rate</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((row) => (
              <tr className="border-b border-brand-border/20" key={row.url}>
                <td className="p-3 font-medium">{row.name}</td>
                <td className="p-3">{row.url}</td>
                <td className="p-3">{row.totalViews}</td>
                <td className="p-3">{row.uniqueVisitors}</td>
                <td className="p-3">{row.averageTime}</td>
                <td className="p-3">{row.exitRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {fullPage && <Pagination page={page} pages={pages} setPage={setPage} />}
    </section>
  );
}
