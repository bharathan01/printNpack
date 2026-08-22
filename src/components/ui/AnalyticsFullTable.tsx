"use client";

import { useState } from "react";
import BackButton from "@/components/common/BackButton";
import AnalyticsRangeFilter from "@/components/ui/AnalyticsRangeFilter";
import ProductActivityTable from "@/components/ui/ProductActivityTable";
import PageActivityTable from "@/components/ui/PageActivityTable";
import { getPageActivity, getProductActivity } from "@/constants/data/analytics";
import type { AnalyticsRange, PageActivity, ProductActivity } from "@/types/analytics";

interface AnalyticsFullTableProps {
  type: "products" | "pages";
}

export default function AnalyticsFullTable({ type }: AnalyticsFullTableProps) {
  const [range, setRange] = useState<AnalyticsRange>("Last 7 Days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const rows =
    type === "products" ? getProductActivity(range) : getPageActivity(range);

  return (
    <div className="mx-auto max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <BackButton
          href="/admin/users-analytics"
          label={
            <h1 className="text-2xl font-semibold text-brand-green group-hover:underline">
              {type === "products" ? "All Product Activity" : "All Page Activity"}
            </h1>
          }
          className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
          iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
        />
        <AnalyticsRangeFilter
          customEnd={customEnd}
          customStart={customStart}
          range={range}
          setCustomEnd={setCustomEnd}
          setCustomStart={setCustomStart}
          setRange={setRange}
        />
      </div>
      {type === "products" ? (
        <ProductActivityTable fullPage rows={rows as ProductActivity[]} />
      ) : (
        <PageActivityTable fullPage rows={rows as PageActivity[]} />
      )}
    </div>
  );
}
