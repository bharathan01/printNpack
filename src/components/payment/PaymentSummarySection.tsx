"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { initialPayments } from "@/constants/data/payment";
import type { Payment, PaymentStatus, PaymentMethod, PaymentDateRange } from "@/types/payment";
import PaymentStats from "./PaymentStats";
import PaymentChart from "./PaymentChart";
import PaymentFilters from "./PaymentFilters";
import PaymentTable from "./PaymentTable";
import PaymentDetailDrawer from "./PaymentDetailDrawer";

const TABLE_LIMIT = 10;

export default function PaymentSummarySection() {
  const [dateRange, setDateRange] = useState<PaymentDateRange>("Last 7 Days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "All">("All");
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | "All">("All");
  const [viewingPayment, setViewingPayment] = useState<Payment | null>(null);

  const filteredPayments = useMemo(() => {
    return initialPayments
      .filter((p) => {
        if (statusFilter !== "All" && p.status !== statusFilter) return false;
        if (methodFilter !== "All" && p.method !== methodFilter) return false;
        if (search) {
          const q = search.toLowerCase();
          const matchesSearch =
            p.id.toLowerCase().includes(q) ||
            p.orderId.toLowerCase().includes(q) ||
            p.customer.name.toLowerCase().includes(q) ||
            p.transactionId.toLowerCase().includes(q);
          if (!matchesSearch) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime());
  }, [search, statusFilter, methodFilter]);

  const displayedPayments = filteredPayments.slice(0, TABLE_LIMIT);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
        </div>
        <select
          aria-label="Date range"
          className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value as PaymentDateRange)}
        >
          <option value="Today">Today</option>
          <option value="Last 7 Days">Last 7 Days</option>
          <option value="Last 30 Days">Last 30 Days</option>
          <option value="This Month">This Month</option>
          <option value="Custom Date Range">Custom Date Range</option>
        </select>
      </div>

      <PaymentStats payments={filteredPayments} />

      <PaymentChart dateRange={dateRange} />

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-brand-green">Payment Transactions</h2>
            <p className="mt-1 text-sm text-brand-muted-green">Showing latest {TABLE_LIMIT} records</p>
          </div>
          <Link
            className="shrink-0 rounded-lg border border-brand-green px-3 py-1.5 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-brand-white"
            href="/admin/payments/all"
          >
            View all
          </Link>
        </div>
        <div className="px-5 pb-4 sm:px-6">
          <PaymentFilters
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            methodFilter={methodFilter}
            onMethodFilterChange={setMethodFilter}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            customStart={customStart}
            customEnd={customEnd}
            onCustomStartChange={setCustomStart}
            onCustomEndChange={setCustomEnd}
          />
        </div>
        <PaymentTable payments={displayedPayments} onView={setViewingPayment} />
      </section>

      <PaymentDetailDrawer payment={viewingPayment} onClose={() => setViewingPayment(null)} />
    </div>
  );
}
