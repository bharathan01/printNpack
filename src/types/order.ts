export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Returned";

export type OrderPaymentStatus =
  | "Paid"
  | "Pending"
  | "Refunded"
  | "Failed";

export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  paymentStatus: OrderPaymentStatus;
  status: OrderStatus;
  date: string;
}

export type AdminOrderStatus = Exclude<OrderStatus, "Returned"> | "Confirmed";
export type PaymentDetailStatus = "Pending" | "Processing" | "Successful" | "Failed" | "Cancelled" | "Refunded" | "Partially Refunded";

export interface OrderDetailProduct extends OrderItem {
  sku: string;
  imageLabel: string;
  customizationImageLabel?: string;
  customerNote?: string;
}

export interface OrderDetails extends Omit<Order, "items" | "status"> {
  status: AdminOrderStatus;
  updatedAt: string;
  expectedDeliveryDate: string;
  actualDeliveryDate?: string;
  items: OrderDetailProduct[];
  discount: number;
  couponCode?: string;
  shippingCharge: number;
  tax: number;
  customer: { userId?: string; email?: string; phone: string };
  shippingAddress: { recipientName: string; phone: string; street: string; city: string; state: string; postalCode: string; country: string };
  payment: { id: string; transactionId?: string; amount: number; currency: string; method: string; provider: string; status: PaymentDetailStatus; paidAt: string; updatedAt: string; failureReason?: string; refundAmount?: number; refundStatus?: string; refundDate?: string; refundReason?: string };
  delivery: { provider: string; trackingNumber: string };
  orderNote?: string;
  timeline: { event: string; date: string; actor?: string; previousStatus?: string; newStatus?: string }[];
}
