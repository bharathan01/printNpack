"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Eye, Pencil, Trash2, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { productStatusConfig } from "@/config/admin-products";
import { adminProducts } from "@/constants/data/admin-products";
import type { AdminProduct } from "@/types/admin-products";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import Pagination from "@/components/ui/Pagination";

type SortOption = "name" | "stock" | "price";
const OVERVIEW_LIMIT = 5;
const PER_PAGE = 6;

interface AdminProductsTableProps {
  showAll?: boolean;
}

export default function AdminProductsTable({ showAll = false }: AdminProductsTableProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("name");
  const [products, setProducts] = useState<AdminProduct[]>(adminProducts);
  const [page, setPage] = useState(1);
  const visibleProducts = useMemo(
    () =>
      products
        .filter((product) =>
          `${product.id} ${product.name} ${product.category}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((first, second) =>
          sortBy === "name"
            ? first.name.localeCompare(second.name)
            : sortBy === "stock"
              ? second.stock - first.stock
              : Number.parseFloat(second.price.slice(1)) -
                Number.parseFloat(first.price.slice(1)),
        ),
    [products, search, sortBy],
  );

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<{ id: string; name: string } | null>(null);
  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const displayedProducts = showAll
    ? visibleProducts.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)
    : visibleProducts.slice(0, OVERVIEW_LIMIT);

  const toggleProductStatus = (id: string) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id
          ? {
              ...product,
              status: product.status === "Active" ? "Inactive" : "Active",
            }
          : product,
      ),
    );
  };

  const handleDeleteClick = (id: string, name: string) => {
    setProductToDelete({ id, name });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      setProducts((current) => current.filter((p) => p.id !== productToDelete.id));
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
    }
  };

  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
      <div className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">Products</h2>
          <p className="mt-1 text-sm text-brand-muted-green">{showAll ? `Showing ${visibleProducts.length} products` : "Manage product inventory and availability."}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
          <label className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-muted-green"
            />
            <input
              aria-label="Search products"
              className="w-full rounded-lg border border-brand-border/50 bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-green outline-none placeholder:text-brand-muted-green focus:border-brand-green sm:w-60"
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search products"
              value={search}
            />
          </label>
          <select
            aria-label="Sort products"
            className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
            onChange={(event) => { setSortBy(event.target.value as SortOption); setPage(1); }}
            value={sortBy}
          >
            <option value="name">Sort: Name</option>
            <option value="stock">Sort: Stock</option>
            <option value="price">Sort: Price</option>
          </select>
          {showAll ? (
            <Link className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-brand-white hover:bg-brand-green/90" href="/admin/products/new"><Plus className="size-4" />Add New Product</Link>
          ) : (
            <Link className="inline-flex items-center justify-center rounded-lg border border-brand-green px-3 py-2 text-sm font-semibold text-brand-green hover:bg-brand-green hover:text-brand-white" href="/admin/products/all">View all</Link>
          )}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-260 border-collapse text-left text-sm">
          <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
            <tr>
              <th className="px-5 py-3 font-semibold sm:px-6">Product ID</th>
              <th className="px-5 py-3 font-semibold">Product</th>
              <th className="px-5 py-3 font-semibold">Stock</th>
              <th className="px-5 py-3 font-semibold">Category</th>
              <th className="px-5 py-3 font-semibold">Price</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold sm:px-6">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/20">
            {displayedProducts.map((product) => (
              <tr className="text-brand-green" key={product.id}>
                <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">
                  {product.id}
                </td>
                <td className="min-w-56 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Image
                      alt=""
                      className="size-10 rounded-lg object-cover"
                      height={40}
                      src={product.image}
                      width={40}
                    />
                    <Link className="font-medium hover:underline" href={`/admin/products/${encodeURIComponent(product.id)}`}>{product.name}</Link>
                  </div>
                </td>
                <td className="px-5 py-4">{product.stock}</td>
                <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">
                  {product.category}
                </td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">
                  {product.price}
                </td>
                <td className="px-5 py-4">
                  <button
                    aria-label={`Set ${product.name} to ${product.status === "Active" ? "inactive" : "active"}`}
                    aria-pressed={product.status === "Active"}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${product.status === "Active" ? "bg-brand-green" : "bg-brand-border"}`}
                    onClick={() => toggleProductStatus(product.id)}
                    type="button"
                  >
                    <span
                      className={`inline-flex size-5 transform rounded-full bg-brand-white shadow-sm transition-transform ${product.status === "Active" ? "translate-x-5" : "translate-x-1"}`}
                    />
                    <span className="sr-only">{product.status}</span>
                  </button>
                  <span
                    className={`ml-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${productStatusConfig[product.status].className}`}
                  >
                    {product.status}
                  </span>
                </td>
                <td className="px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-1.5">
                    <Link className="rounded p-1.5 text-brand-muted-green transition-colors hover:bg-brand-beige/40 hover:text-brand-green" href={`/admin/products/${encodeURIComponent(product.id)}`} title="View">
                      <Eye className="size-4.5" />
                    </Link>
                    <Link className="rounded p-1.5 text-brand-muted-green transition-colors hover:bg-brand-beige/40 hover:text-brand-green" href={`/admin/products/${encodeURIComponent(product.id)}/edit`} title="Edit">
                      <Pencil className="size-4.5" />
                    </Link>
                    <button
                      className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50/50 rounded transition-colors"
                      onClick={() => handleDeleteClick(product.id, product.name)}
                      title="Delete"
                      type="button"
                    >
                      <Trash2 className="size-4.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visibleProducts.length === 0 && (
        <p className="p-6 text-center text-sm text-brand-muted-green">
          No products match your search.
        </p>
      )}
      {showAll && visibleProducts.length > 0 && <Pagination page={currentPage} pages={totalPages} setPage={setPage} />}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setProductToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </section>
  );
}
