"use client";

import { analyticsRanges } from "@/config/analytics";
import type { AnalyticsRange } from "@/types/analytics";

interface AnalyticsRangeFilterProps {
  range: AnalyticsRange;
  setRange: (range: AnalyticsRange) => void;
  customStart: string;
  customEnd: string;
  setCustomStart: (value: string) => void;
  setCustomEnd: (value: string) => void;
}

export default function AnalyticsRangeFilter({
  range,
  setRange,
  customStart,
  customEnd,
  setCustomStart,
  setCustomEnd,
}: AnalyticsRangeFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <select
        aria-label="Date range"
        className="rounded border border-brand-border bg-brand-white px-3 py-2 text-sm"
        onChange={(event) => setRange(event.target.value as AnalyticsRange)}
        value={range}
      >
        {analyticsRanges.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
      {range === "Custom Date Range" && (
        <>
          <input
            aria-label="Custom start date"
            className="rounded border border-brand-border px-2 py-1 text-sm"
            onChange={(event) => setCustomStart(event.target.value)}
            type="date"
            value={customStart}
          />
          <input
            aria-label="Custom end date"
            className="rounded border border-brand-border px-2 py-1 text-sm"
            onChange={(event) => setCustomEnd(event.target.value)}
            type="date"
            value={customEnd}
          />
        </>
      )}
    </div>
  );
}
