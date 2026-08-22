"use client";

import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import type { AdminOrderStatus, OrderDetails } from "@/types/order";
import { orderStatusStyles } from "@/config/order";
import { printPackageDetails } from "@/lib/packageDetailsTemplate";
import { printInvoice } from "@/lib/invoiceTemplate";
import bagOne from "@/assets/products/bag-1.jpg";
import bagTwo from "@/assets/products/bag-2.jpg";

const statusOptions: AdminOrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];
const dateTime = (value: string) =>
  new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
const currency = (value: number) => `₹${value.toLocaleString("en-IN")}`;
const cardClass =
  "rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6";

interface OrderDetailsContentProps {
  order: OrderDetails;
}

export default function OrderDetailsContent({
  order,
}: OrderDetailsContentProps) {
  const [status, setStatus] = useState<AdminOrderStatus>(order.status);
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState(
    order.expectedDeliveryDate.slice(0, 10),
  );
  const [notes, setNotes] = useState<string[]>([]);
  const [newNote, setNewNote] = useState("");
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  return (
    <>
      <section className={cardClass}>
        <div className="flex flex-col gap-5 xl:flex-row xl:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold text-brand-green">
                {order.id}
              </h1>
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${orderStatusStyles[status === "Confirmed" ? "Processing" : status]}`}
              >
                {status}
              </span>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-brand-muted-green sm:grid-cols-3">
              <p>
                <span className="font-medium text-brand-green">
                  Order date:
                </span>{" "}
                {dateTime(order.date)}
              </p>
              <p>
                <span className="font-medium text-brand-green">
                  Last updated:
                </span>{" "}
                {dateTime(order.updatedAt)}
              </p>
              <label>
                <span className="font-medium text-brand-green">
                  Expected delivery:
                </span>
                <input
                  className="ml-2 rounded border border-brand-border/50 px-2 py-1"
                  onChange={(event) =>
                    setExpectedDeliveryDate(event.target.value)
                  }
                  type="date"
                  value={expectedDeliveryDate}
                />
              </label>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-brand-border/50 px-3 py-2 text-sm font-semibold text-brand-green hover:bg-brand-beige/50"
              onClick={() => printInvoice(order)}
              type="button"
            >
              <FileText className="size-4" />
              Print Invoice
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-3 py-2 text-sm font-semibold text-brand-white hover:bg-brand-green/90"
              onClick={() => printPackageDetails(order)}
              type="button"
            >
              <Download className="size-4" />
              Package Details
            </button>
          </div>
        </div>
        <label className="mt-5 block max-w-xs text-sm font-medium text-brand-green">
          Order status
          <select
            className="mt-1.5 w-full rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm outline-none focus:border-brand-green"
            onChange={(event) =>
              setStatus(event.target.value as AdminOrderStatus)
            }
            value={status}
          >
            {statusOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </section>
      <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
        <div className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-brand-green">Products</h2>
        </div>
        <div className="divide-y divide-brand-border/20">
          {order.items.map((item, index) => (
            <article
              className="grid gap-4 p-5 sm:grid-cols-[7rem_1fr] sm:p-6"
              key={item.sku}
            >
              <img
                alt={item.productName}
                className="h-24 w-28 rounded-lg object-cover"
                src={(index === 0 ? bagOne : bagTwo).src}
              />
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-semibold text-brand-green">
                      {item.productName}
                    </p>
                    <p className="mt-1 text-sm text-brand-muted-green">
                      SKU: {item.sku}
                    </p>
                  </div>
                  <p className="font-semibold text-brand-green">
                    {currency(item.quantity * item.price)}
                  </p>
                </div>
                <div className="mt-3 grid gap-2 text-sm text-brand-muted-green sm:grid-cols-3">
                  <p>Quantity: {item.quantity}</p>
                  <p>Unit price: {currency(item.price)}</p>
                  <p>Total: {currency(item.quantity * item.price)}</p>
                </div>
                {item.customizationImageLabel && (
                  <div className="mt-4 rounded-lg border border-brand-border/30 p-3 text-sm">
                    <p className="font-medium text-brand-green">
                      Customization: {item.customizationImageLabel}
                    </p>
                    <img
                      alt={item.customizationImageLabel}
                      className="mt-3 h-24 w-28 rounded-lg object-cover"
                      src={bagTwo.src}
                    />
                    <div className="mt-2 flex gap-2">
                      <button
                        className="inline-flex items-center gap-1 text-brand-green hover:underline"
                        onClick={() => window.open(bagTwo.src, "_blank")}
                        type="button"
                      >
                        <Eye className="size-4" />
                        View image
                      </button>
                      <a
                        className="inline-flex items-center gap-1 text-brand-green hover:underline"
                        download="customer-logo-artwork.jpg"
                        href={bagTwo.src}
                      >
                        <Download className="size-4" />
                        Download image
                      </a>
                    </div>
                  </div>
                )}
                {item.customerNote && (
                  <p className="mt-3 text-sm text-brand-muted-green">
                    <span className="font-medium text-brand-green">
                      Product note:
                    </span>{" "}
                    {item.customerNote}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="grid gap-6 xl:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-lg font-semibold text-brand-green">
            Customer Details
          </h2>
          <div className="mt-4 grid gap-4 text-sm text-brand-muted-green sm:grid-cols-2">
            <div>
              <p>User ID: {order.customer.userId ?? "Guest order"}</p>
              <p className="mt-2">Name: {order.customerName}</p>
              <p className="mt-2">
                Email: {order.customer.email ?? "Not provided"}
              </p>
              <p className="mt-2">Phone: {order.customer.phone}</p>
            </div>
            <address className="not-italic">
              <p className="font-medium text-brand-green">
                Shipping address snapshot
              </p>
              <p className="mt-2">{order.shippingAddress.recipientName}</p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                {order.shippingAddress.postalCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </address>
          </div>
        </section>
        <section className={cardClass}>
          <h2 className="text-lg font-semibold text-brand-green">
            Payment Details
          </h2>
          <div className="mt-4 grid gap-2 text-sm text-brand-muted-green sm:grid-cols-2">
            <p>Payment ID: {order.payment.id}</p>
            <p>Transaction ID: {order.payment.transactionId ?? "—"}</p>
            <p>
              Amount: {currency(order.payment.amount)} {order.payment.currency}
            </p>
            <p>Method: {order.payment.method}</p>
            <p>Provider: {order.payment.provider}</p>
            <p>Status: {order.payment.status}</p>
            <p>Payment date: {dateTime(order.payment.paidAt)}</p>
            <p>Last updated: {dateTime(order.payment.updatedAt)}</p>
          </div>
        </section>
      </div>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">
          Order-Level Notes
        </h2>
        {order.orderNote && (
          <p className="mt-3 text-sm text-brand-muted-green">
            {order.orderNote}
          </p>
        )}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <textarea
            aria-label="Add order note"
            className="min-h-20 flex-1 rounded-lg border border-brand-border/50 p-3 text-sm outline-none focus:border-brand-green"
            onChange={(event) => setNewNote(event.target.value)}
            placeholder="Add a note for this order..."
            value={newNote}
          />
          <button
            className="self-end rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-brand-white hover:bg-brand-green/90"
            onClick={() => {
              if (newNote.trim()) {
                setNotes((current) => [...current, newNote.trim()]);
                setNewNote("");
              }
            }}
            type="button"
          >
            Add note
          </button>
        </div>
        {notes.map((note) => (
          <p className="mt-3 text-sm text-brand-muted-green" key={note}>
            {note}
          </p>
        ))}
      </section>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">
          Order Timeline
        </h2>
        <ol className="mt-5 space-y-4 border-l border-brand-border/40 pl-5">
          {order.timeline.map((entry) => (
            <li
              className="relative text-sm text-brand-muted-green"
              key={`${entry.event}-${entry.date}`}
            >
              <span className="absolute -left-6 top-1.5 size-2 rounded-full bg-brand-green" />
              <p className="font-medium text-brand-green">{entry.event}</p>
              <p className="mt-1">
                {dateTime(entry.date)}
                {entry.actor && ` · ${entry.actor}`}
                {entry.previousStatus &&
                  ` · ${entry.previousStatus} → ${entry.newStatus}`}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section className={cardClass}>
        <h2 className="text-lg font-semibold text-brand-green">
          Order Summary
        </h2>
        <dl className="mt-4 grid w-full gap-x-12 gap-y-3 text-sm text-brand-muted-green sm:grid-cols-2">
          <div className="flex justify-between border-b border-brand-border/20 pb-3">
            <dt>Subtotal</dt>
            <dd>{currency(subtotal)}</dd>
          </div>
          <div className="flex justify-between border-b border-brand-border/20 pb-3">
            <dt>Discount {order.couponCode && `(${order.couponCode})`}</dt>
            <dd>-{currency(order.discount)}</dd>
          </div>
          <div className="flex justify-between border-b border-brand-border/20 pb-3">
            <dt>Shipping</dt>
            <dd>{currency(order.shippingCharge)}</dd>
          </div>
          <div className="flex justify-between border-b border-brand-border/20 pb-3">
            <dt>Tax</dt>
            <dd>{currency(order.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-brand-border/30 pt-3 font-semibold text-brand-green sm:col-span-2">
            <dt>Final total</dt>
            <dd>{currency(order.total)}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
