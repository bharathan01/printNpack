"use client";

import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import BackButton from "@/components/common/BackButton";
import { orderDetails } from "@/constants/data/orderDetails";
import type { AdminOrderStatus } from "@/types/order";
import { orderStatusStyles } from "@/config/order";
import bagOne from "@/assets/products/bag-1.jpg";
import bagTwo from "@/assets/products/bag-2.jpg";
import { createPackageDetailsTemplate } from "@/lib/packageDetailsTemplate";
import { createInvoiceTemplate } from "@/lib/invoiceTemplate";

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

function printHtml(html: string) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;width:0;height:0;border:0;visibility:hidden";
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
    window.setTimeout(() => frame.remove(), 1000);
  };
  frame.srcdoc = html;
  document.body.appendChild(frame);
}

export default function OrderDetailsPage() {
  const [status, setStatus] = useState<AdminOrderStatus>(orderDetails.status);
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState(
    orderDetails.expectedDeliveryDate.slice(0, 10),
  );
  const [notes, setNotes] = useState<string[]>([]);
  const [newNote, setNewNote] = useState("");
  const subtotal = orderDetails.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  function printDocument(title: "Order details" | "Invoice") {
    if (title === "Invoice") {
      printHtml(createInvoiceTemplate(orderDetails));
      return;
    }
    const products = orderDetails.items
      .map(
        (item) =>
          `<li>${item.sku} — ${item.productName} × ${item.quantity} at ${currency(item.price)} = ${currency(item.quantity * item.price)}${item.customizationImageLabel ? `; Customization: ${item.customizationImageLabel}` : ""}${item.customerNote ? `; Note: ${item.customerNote}` : ""}</li>`,
      )
      .join("");
    printHtml(
      `<!doctype html><html><head><title>${title}</title></head><body><h1>${title}</h1><p>Order: ${orderDetails.id}</p><p>Order date: ${dateTime(orderDetails.date)}</p><h2>Customer</h2><p>${orderDetails.customerName}<br>${orderDetails.customer.email ?? ""}<br>${orderDetails.customer.phone}</p><h2>Delivery address</h2><p>${orderDetails.shippingAddress.recipientName}<br>${orderDetails.shippingAddress.street}<br>${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.state} ${orderDetails.shippingAddress.postalCode}<br>${orderDetails.shippingAddress.country}</p><h2>Products</h2><ul>${products}</ul>${orderDetails.orderNote ? `<p>Order note: ${orderDetails.orderNote}</p>` : ""}<h2>Order summary</h2><p>Subtotal: ${currency(subtotal)}<br>Discount: ${currency(orderDetails.discount)}<br>Shipping: ${currency(orderDetails.shippingCharge)}<br>Tax: ${currency(orderDetails.tax)}<br><strong>Final total: ${currency(orderDetails.total)}</strong></p></body></html>`,
    );
  }

  function printPackageDetails() {
    const packageDetails = createPackageDetailsTemplate(orderDetails);
    printHtml(packageDetails);
  }

  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <BackButton
        className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
        href="/admin/orders/all"
        iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
        label={
          <span className="text-lg font-semibold group-hover:underline">
            Back to Orders
          </span>
        }
      />

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold text-brand-green">
                {orderDetails.id}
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
                {dateTime(orderDetails.date)}
              </p>
              <p>
                <span className="font-medium text-brand-green">
                  Last updated:
                </span>{" "}
                {dateTime(orderDetails.updatedAt)}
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
              onClick={() => printDocument("Invoice")}
              type="button"
            >
              <FileText className="size-4" />
              Print Invoice
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-3 py-2 text-sm font-semibold text-brand-white hover:bg-brand-green/90"
              onClick={printPackageDetails}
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
          {orderDetails.items.map((item, index) => (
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
        <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-semibold text-brand-green">
            Customer Details
          </h2>
          <div className="mt-4 grid gap-4 text-sm text-brand-muted-green sm:grid-cols-2">
            <div>
              <p>User ID: {orderDetails.customer.userId ?? "Guest order"}</p>
              <p className="mt-2">Name: {orderDetails.customerName}</p>
              <p className="mt-2">
                Email: {orderDetails.customer.email ?? "Not provided"}
              </p>
              <p className="mt-2">Phone: {orderDetails.customer.phone}</p>
            </div>
            <address className="not-italic">
              <p className="font-medium text-brand-green">
                Shipping address snapshot
              </p>
              <p className="mt-2">
                {orderDetails.shippingAddress.recipientName}
              </p>
              <p>{orderDetails.shippingAddress.phone}</p>
              <p>{orderDetails.shippingAddress.street}</p>
              <p>
                {orderDetails.shippingAddress.city},{" "}
                {orderDetails.shippingAddress.state}{" "}
                {orderDetails.shippingAddress.postalCode}
              </p>
              <p>{orderDetails.shippingAddress.country}</p>
            </address>
          </div>
        </section>
        <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-semibold text-brand-green">
            Payment Details
          </h2>
          <div className="mt-4 grid gap-2 text-sm text-brand-muted-green sm:grid-cols-2">
            <p>Payment ID: {orderDetails.payment.id}</p>
            <p>Transaction ID: {orderDetails.payment.transactionId ?? "—"}</p>
            <p>
              Amount: {currency(orderDetails.payment.amount)}{" "}
              {orderDetails.payment.currency}
            </p>
            <p>Method: {orderDetails.payment.method}</p>
            <p>Provider: {orderDetails.payment.provider}</p>
            <p>Status: {orderDetails.payment.status}</p>
            <p>Payment date: {dateTime(orderDetails.payment.paidAt)}</p>
            <p>Last updated: {dateTime(orderDetails.payment.updatedAt)}</p>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-brand-green">
          Order-Level Notes
        </h2>
        {orderDetails.orderNote && (
          <p className="mt-3 text-sm text-brand-muted-green">
            {orderDetails.orderNote}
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

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-brand-green">
          Order Timeline
        </h2>
        <ol className="mt-5 space-y-4 border-l border-brand-border/40 pl-5">
          {orderDetails.timeline.map((entry) => (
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

      <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-brand-green">
          Order Summary
        </h2>
        <dl className="mt-4 max-w-md space-y-3 text-sm text-brand-muted-green">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{currency(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>
              Discount {orderDetails.couponCode && `(${orderDetails.couponCode})`}
            </dt>
            <dd>-{currency(orderDetails.discount)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{currency(orderDetails.shippingCharge)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Tax</dt>
            <dd>{currency(orderDetails.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-brand-border/30 pt-3 font-semibold text-brand-green">
            <dt>Final total</dt>
            <dd>{currency(orderDetails.total)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
