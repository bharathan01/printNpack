const escapeHtml = (value) =>
  String(value).replace(/[&<>'"]/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
      character
    ] ?? character,
  );

/**
 * Returns a printable HTML packing label without barcode or QR content.
 */
export function createPackageDetailsTemplate(order) {
  const { shippingAddress: address } = order;
  const products = order.items
    .map(
      (item) => `<li><strong>${escapeHtml(item.sku)}</strong> · ${escapeHtml(item.productName)} <span>Qty: ${item.quantity}</span></li>`,
    )
    .join("");
  const orderDate = new Date(order.date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return `<!doctype html><html><head><title>Package Details ${escapeHtml(order.id)}</title><style>@page{size:A4;margin:18mm}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;color:#173c2b}.label{border:3px solid #173c2b;max-width:760px;margin:auto}.section{padding:22px 28px;border-bottom:2px solid #173c2b}.section:last-child{border:0}.header{display:flex;justify-content:space-between;gap:20px}.brand{font-size:28px;font-weight:800;letter-spacing:-1px}.small{font-size:13px;line-height:1.45}.title{font-size:14px;font-weight:700;letter-spacing:1px;margin:0 0 12px}.order-id{font-size:18px;font-weight:700;text-align:right}.recipient{font-size:20px;font-weight:700;margin:0 0 7px}.address{font-size:16px;line-height:1.45}.items{list-style:none;padding:0;margin:0}.items li{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid #cbd5cf;font-size:15px}.items li:last-child{border:0}.note{margin:0;font-size:14px;line-height:1.45}</style></head><body><main class="label"><section class="section header"><div><div class="brand">ECO PACK SOLUTIONS</div><p class="small">Packaging made simple<br>support@ecopack.example · +91 44 4000 0000</p></div><div><p class="order-id">${escapeHtml(order.id)}</p><p class="small">Order date: ${escapeHtml(orderDate)}</p></div></section><section class="section"><h1 class="title">PACKAGE DETAILS · SHIP TO</h1><p class="recipient">${escapeHtml(address.recipientName)}</p><p class="address">${escapeHtml(address.phone)}<br>${escapeHtml(address.street)}<br>${escapeHtml(address.city)}, ${escapeHtml(address.state)} ${escapeHtml(address.postalCode)}<br>${escapeHtml(address.country)}</p></section><section class="section"><h2 class="title">ITEMS TO PACK</h2><ul class="items">${products}</ul></section>${order.orderNote ? `<section class="section"><h2 class="title">ORDER NOTE</h2><p class="note">${escapeHtml(order.orderNote)}</p></section>` : ""}</main></body></html>`;
}

export function printPackageDetails(order) {
  printHtml(createPackageDetailsTemplate(order));
}
import { printHtml } from "./printHtml";
