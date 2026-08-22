"use client";

import { Search } from "lucide-react";
import { paymentMethods, paymentDateRanges } from "@/config/payment";
import type { PaymentStatus, PaymentMethod, PaymentDateRange } from "@/types/payment";

const allStatuses: PaymentStatus[] = [
  "Pending",
  "Processing",
  "Successful",
  "Failed",
  "Cancelled",
  "Refunded",
  "Partially Refunded",
];

interface PaymentFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: PaymentStatus | "All";
  onStatusFilterChange: (val: PaymentStatus | "All") => void;
  methodFilter: PaymentMethod | "All";
  onMethodFilterChange: (val: PaymentMethod | "All") => void;
  dateRange: PaymentDateRange;
  onDateRangeChange: (val: PaymentDateRange) => void;
  customStart: string;
  customEnd: string;
  onCustomStartChange: (val: string) => void;
  onCustomEndChange: (val: string) => void;
}

export default function PaymentFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  methodFilter,
  onMethodFilterChange,
  dateRange,
  onDateRangeChange,
  customStart,
  customEnd,
  onCustomStartChange,
  onCustomEndChange,
}: PaymentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <label className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-muted-green" />
        <input
          aria-label="Search payments"
          className="w-full rounded-lg border border-brand-border/50 bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-green outline-none placeholder:text-brand-muted-green focus:border-brand-green sm:w-64"
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search ID, order, customer, txn..."
          value={search}
        />
      </label>
      <select
        aria-label="Filter by status"
        className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value as PaymentStatus | "All")}
      >
        <option value="All">All Statuses</option>
        {allStatuses.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <select
        aria-label="Filter by method"
        className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
        value={methodFilter}
        onChange={(e) => onMethodFilterChange(e.target.value as PaymentMethod | "All")}
      >
        <option value="All">All Methods</option>
        {paymentMethods.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      <select
        aria-label="Date range"
        className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
        value={dateRange}
        onChange={(e) => onDateRangeChange(e.target.value as PaymentDateRange)}
      >
        {paymentDateRanges.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      {dateRange === "Custom Date Range" && (
        <>
          <input
            aria-label="Custom start date"
            className="rounded-lg border border-brand-border/50 px-2 py-2 text-sm outline-none focus:border-brand-green"
            onChange={(e) => onCustomStartChange(e.target.value)}
            type="date"
            value={customStart}
          />
          <input
            aria-label="Custom end date"
            className="rounded-lg border border-brand-border/50 px-2 py-2 text-sm outline-none focus:border-brand-green"
            onChange={(e) => onCustomEndChange(e.target.value)}
            type="date"
            value={customEnd}
          />
        </>
      )}
    </div>
  );
}
