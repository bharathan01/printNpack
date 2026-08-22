import type { OrderDetails } from "@/types/order";

export const orderDetails: OrderDetails = {
  id: "ORD-1284", customerName: "John Doe", total: 248, paymentStatus: "Paid", status: "Delivered",
  date: "2026-08-22T10:30:00", updatedAt: "2026-08-22T15:10:00", expectedDeliveryDate: "2026-08-25T18:00:00", actualDeliveryDate: "2026-08-22T15:00:00",
  items: [
    { sku: "CKM-120", productName: "Classic Kraft Mailer", quantity: 120, price: 2, imageLabel: "Classic Kraft Mailer", customizationImageLabel: "Customer logo artwork", customerNote: "Use the logo centered on the front." },
    { sku: "CPB-004", productName: "Custom Printed Box", quantity: 4, price: 2, imageLabel: "Custom Printed Box", customerNote: "Pack each box separately." },
  ],
  discount: 32, couponCode: "WELCOME32", shippingCharge: 12, tax: 20,
  customer: { userId: "USR-1042", email: "john.doe@example.com", phone: "+91 98765 43210" },
  shippingAddress: { recipientName: "John Doe", phone: "+91 98765 43210", street: "42, Lake View Road, Alwarpet", city: "Chennai", state: "Tamil Nadu", postalCode: "600018", country: "India" },
  payment: { id: "PAY-900284", transactionId: "txn_8HB1294", amount: 248, currency: "INR", method: "UPI", provider: "Razorpay", status: "Successful", paidAt: "2026-08-22T10:31:00", updatedAt: "2026-08-22T10:31:00" },
  delivery: { provider: "Delhivery", trackingNumber: "DLV-784201992" },
  orderNote: "Please call the recipient before delivery.",
  timeline: [
    { event: "Order placed", date: "2026-08-22T10:30:00", actor: "John Doe" },
    { event: "Order status changed", date: "2026-08-22T15:00:00", actor: "Admin Maya", previousStatus: "Shipped", newStatus: "Delivered" },
  ],
};
