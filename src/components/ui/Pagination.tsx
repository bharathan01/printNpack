"use client";

interface PaginationProps {
  page: number;
  pages: number;
  setPage: (page: number) => void;
}

export default function Pagination({ page, pages, setPage }: PaginationProps) {
  return (
    <div className="flex items-center justify-end gap-3 p-4 text-sm">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        type="button"
        className="rounded border border-brand-border/40 px-3 py-1 text-xs hover:bg-brand-beige/50 disabled:opacity-50"
      >
        Previous
      </button>
      <span>
        Page {page} of {pages}
      </span>
      <button
        disabled={page === pages}
        onClick={() => setPage(page + 1)}
        type="button"
        className="rounded border border-brand-border/40 px-3 py-1 text-xs hover:bg-brand-beige/50 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
