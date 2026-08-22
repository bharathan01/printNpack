"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import BackButton from "@/components/common/BackButton";
import Pagination from "@/components/ui/Pagination";
import OrdersTable from "@/components/order/OrdersTable";
import { mockOrders } from "@/constants/data/orders";
import type { Order, OrderPaymentStatus, OrderStatus } from "@/types/order";

const PER_PAGE = 10;

export default function AllOrdersPage() {
  const [orders, setOrders] = useState(mockOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "All">("All");
  const [paymentFilter, setPaymentFilter] = useState<OrderPaymentStatus | "All">("All");
  const [page, setPage] = useState(1);
  const [isAddingOrder, setIsAddingOrder] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [total, setTotal] = useState("");

  const filteredOrders = useMemo(() => orders
    .filter((order) => {
      if (statusFilter !== "All" && order.status !== statusFilter) return false;
      if (paymentFilter !== "All" && order.paymentStatus !== paymentFilter) return false;
      const query = search.trim().toLowerCase();
      return !query || order.id.toLowerCase().includes(query) || order.customerName.toLowerCase().includes(query);
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [orders, paymentFilter, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedOrders = filteredOrders.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  function addOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(total);
    if (!customerName.trim() || !Number.isFinite(amount) || amount <= 0) return;

    const nextNumber = Math.max(...orders.map((order) => Number(order.id.replace("ORD-", "")))) + 1;
    const newOrder: Order = {
      id: `ORD-${nextNumber}`,
      customerName: customerName.trim(),
      items: [{ productName: "New order item", quantity: 1, price: amount }],
      total: amount,
      paymentStatus: "Pending",
      status: "Pending",
      date: new Date().toISOString(),
    };

    setOrders((currentOrders) => [newOrder, ...currentOrders]);
    setCustomerName("");
    setTotal("");
    setIsAddingOrder(false);
    setPage(1);
  }

  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <BackButton
          className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
          href="/admin/orders"
          iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
          label={<h1 className="text-2xl font-semibold group-hover:underline">All Orders</h1>}
        />
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-brand-white transition-colors hover:bg-brand-green/90"
          onClick={() => setIsAddingOrder(true)}
          type="button"
        >
          <Plus className="size-4" />
          Add New Order
        </button>
      </div>

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-brand-green">Order Management</h2>
            <p className="mt-1 text-sm text-brand-muted-green">Showing {filteredOrders.length} orders</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-muted-green" />
              <input aria-label="Search orders" className="w-full rounded-lg border border-brand-border/50 bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-green outline-none placeholder:text-brand-muted-green focus:border-brand-green sm:w-60" onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search orders or customer..." value={search} />
            </label>
            <select aria-label="Filter by order status" className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green" onChange={(event) => { setStatusFilter(event.target.value as OrderStatus | "All"); setPage(1); }} value={statusFilter}>
              <option value="All">All Order Statuses</option>
              {(["Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Returned"] as OrderStatus[]).map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
            <select aria-label="Filter by payment status" className="rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green" onChange={(event) => { setPaymentFilter(event.target.value as OrderPaymentStatus | "All"); setPage(1); }} value={paymentFilter}>
              <option value="All">All Payment Statuses</option>
              {(["Paid", "Pending", "Refunded", "Failed"] as OrderPaymentStatus[]).map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
        </div>
        <OrdersTable orders={paginatedOrders} />
        <Pagination page={currentPage} pages={totalPages} setPage={setPage} />
      </section>

      {isAddingOrder && (
        <div aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-brand-green/30 p-4" role="dialog">
          <form className="w-full max-w-md rounded-2xl bg-brand-white p-6 shadow-xl" onSubmit={addOrder}>
            <h2 className="text-lg font-semibold text-brand-green">Add New Order</h2>
            <p className="mt-1 text-sm text-brand-muted-green">Create a temporary order using the demo data.</p>
            <label className="mt-5 block text-sm font-medium text-brand-green">Customer name
              <input autoFocus className="mt-1.5 w-full rounded-lg border border-brand-border/50 px-3 py-2 text-sm outline-none focus:border-brand-green" onChange={(event) => setCustomerName(event.target.value)} required value={customerName} />
            </label>
            <label className="mt-4 block text-sm font-medium text-brand-green">Order total (₹)
              <input className="mt-1.5 w-full rounded-lg border border-brand-border/50 px-3 py-2 text-sm outline-none focus:border-brand-green" min="1" onChange={(event) => setTotal(event.target.value)} required type="number" value={total} />
            </label>
            <div className="mt-6 flex justify-end gap-3">
              <button className="rounded-lg border border-brand-border/50 px-4 py-2 text-sm font-semibold text-brand-green hover:bg-brand-beige/50" onClick={() => setIsAddingOrder(false)} type="button">Cancel</button>
              <button className="rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-brand-white hover:bg-brand-green/90" type="submit">Add Order</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
