const escapeHtml = (value) =>
  String(value).replace(/[&<>'"]/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
      character
    ] ?? character,
  );

const money = (value) => `₹${Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

export function createInvoiceTemplate(order) {
  const subtotal = order.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const lineItems = order.items
    .map(
      (item) => `<tr><td><strong>${escapeHtml(item.productName)}</strong><br><small>${escapeHtml(item.sku)}</small></td><td>${item.quantity}</td><td>${money(item.price)}</td><td>—</td><td>${money(item.quantity * item.price)}</td></tr>`,
    )
    .join("");
  const date = new Date(order.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  return `<!doctype html><html><head><title>Invoice ${escapeHtml(order.id)}</title><style>@page{size:A4;margin:18mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#151515;font-size:11px;margin:0}.header,.addresses,.footer{display:flex;justify-content:space-between;gap:32px}.invoice-title{font-size:32px;font-weight:800;letter-spacing:-2px}.muted{color:#555}.rule{border:0;border-top:1px solid #222;margin:20px 0}h4{font-size:10px;margin:0 0 7px}p{margin:2px 0}.right{text-align:right}table{width:100%;border-collapse:collapse;margin-top:18px}th{text-align:left;font-size:10px;border-bottom:1px solid #222;padding:7px 0}td{padding:10px 0;border-bottom:1px solid #ddd;vertical-align:top}th:not(:first-child),td:not(:first-child){text-align:right}.summary{margin-left:auto;width:250px;margin-top:16px}.summary div{display:flex;justify-content:space-between;padding:4px 0}.summary .total{border-top:1px solid #222;border-bottom:3px double #222;font-weight:700;padding:8px 0;margin-top:5px}.footer{margin-top:120px}.footer section{width:48%}</style></head><body><header class="header"><div><div class="invoice-title">INVOICE</div><p>${date}</p><p class="muted">Invoice no. INV-${escapeHtml(order.id.replace("ORD-", ""))}</p><p class="muted">Order no. ${escapeHtml(order.id)}</p></div><div class="right"><strong>ECO PACK SOLUTIONS</strong><p>42 Lake View Road, Alwarpet</p><p>Chennai, Tamil Nadu 600018</p><p>support@ecopack.example</p><p>+91 44 4000 0000</p></div></header><hr class="rule"><section class="addresses"><div><h4>CUSTOMER</h4><p>${escapeHtml(order.customerName)}</p><p>${escapeHtml(order.customer.email ?? "")}</p><p>${escapeHtml(order.customer.phone)}</p></div><div class="right"><h4>BILLING / DELIVERY ADDRESS</h4><p>${escapeHtml(order.shippingAddress.recipientName)}</p><p>${escapeHtml(order.shippingAddress.street)}</p><p>${escapeHtml(order.shippingAddress.city)}, ${escapeHtml(order.shippingAddress.state)} ${escapeHtml(order.shippingAddress.postalCode)}</p><p>${escapeHtml(order.shippingAddress.country)}</p></div></section><table><thead><tr><th>DESCRIPTION</th><th>QUANTITY</th><th>UNIT PRICE</th><th>TAX</th><th>NET AMOUNT</th></tr></thead><tbody>${lineItems}</tbody></table><section class="summary"><div><span>Subtotal</span><span>${money(subtotal)}</span></div><div><span>Discount</span><span>−${money(order.discount)}</span></div><div><span>Shipping</span><span>${money(order.shippingCharge)}</span></div><div><span>Tax</span><span>${money(order.tax)}</span></div><div class="total"><span>TOTAL</span><span>${money(order.total)}</span></div><div><span>Payment status</span><span>${escapeHtml(order.payment.status)}</span></div></section><footer class="footer"><section><h4>BANK DETAILS</h4><p><strong>Account name:</strong> Eco Pack Solutions</p><p><strong>Account no.:</strong> 123456789012</p><p><strong>IFSC:</strong> ECOP0000123</p><p><strong>Currency:</strong> INR</p></section><section class="right"><h4>BENEFICIARY</h4><p>Eco Pack Solutions</p><p>42 Lake View Road, Alwarpet</p><p>Chennai, Tamil Nadu 600018</p><p>India</p></section></footer></body></html>`;
}

export function printInvoice(order) {
  printHtml(createInvoiceTemplate(order));
}
import { printHtml } from "./printHtml";
