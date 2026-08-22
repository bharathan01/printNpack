"use client";

import { useState, useMemo } from "react";
import BackButton from "@/components/common/BackButton";
import Pagination from "@/components/ui/Pagination";
import PaymentFilters from "@/components/payment/PaymentFilters";
import PaymentTable from "@/components/payment/PaymentTable";
import PaymentDetailDrawer from "@/components/payment/PaymentDetailDrawer";
import { initialPayments } from "@/constants/data/payment";
import type { Payment, PaymentStatus, PaymentMethod, PaymentDateRange } from "@/types/payment";

const PER_PAGE = 10;

export default function AllPaymentsPage() {
  const [dateRange, setDateRange] = useState<PaymentDateRange>("Last 30 Days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "All">("All");
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | "All">("All");
  const [page, setPage] = useState(1);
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

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedPayments = filteredPayments.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <BackButton
        href="/admin/payments"
        label={
          <h1 className="text-2xl font-semibold text-brand-green group-hover:underline">
            All Payment Transactions
          </h1>
        }
        className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
        iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
      />

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
        <div className="p-5 sm:p-6">
        </div>
        <div className="px-5 pb-4 sm:px-6">
          <PaymentFilters
            search={search}
            onSearchChange={(val) => { setSearch(val); setPage(1); }}
            statusFilter={statusFilter}
            onStatusFilterChange={(val) => { setStatusFilter(val); setPage(1); }}
            methodFilter={methodFilter}
            onMethodFilterChange={(val) => { setMethodFilter(val); setPage(1); }}
            dateRange={dateRange}
            onDateRangeChange={(val) => { setDateRange(val); setPage(1); }}
            customStart={customStart}
            customEnd={customEnd}
            onCustomStartChange={setCustomStart}
            onCustomEndChange={setCustomEnd}
          />
        </div>
        <PaymentTable payments={paginatedPayments} onView={setViewingPayment} />
        <Pagination page={currentPage} pages={totalPages} setPage={setPage} />
      </section>

      <PaymentDetailDrawer payment={viewingPayment} onClose={() => setViewingPayment(null)} />
    </div>
  );
}
