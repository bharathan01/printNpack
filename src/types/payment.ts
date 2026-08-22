export type PaymentStatus =
  | "Pending"
  | "Processing"
  | "Successful"
  | "Failed"
  | "Cancelled"
  | "Refunded"
  | "Partially Refunded";

export type PaymentMethod =
  | "UPI"
  | "Card"
  | "Net Banking"
  | "Wallet"
  | "Cash on Delivery";

export type PaymentDateRange =
  | "Today"
  | "Last 7 Days"
  | "Last 30 Days"
  | "This Month"
  | "Custom Date Range";

export type PaymentChartMetric = "amount" | "count";

export type PaymentChartPoint = {
  label: string;
  successAmount?: number;
  refundedAmount?: number;
  successful?: number;
  pending?: number;
  failed?: number;
};

export type PaymentRefund = {
  amount: number;
  status: "Initiated" | "Successful" | "Failed";
  date: string;
  reason: string;
};

export type PaymentCustomer = {
  name: string;
  email: string;
  phone: string;
  isRegistered: boolean;
};

export type Payment = {
  id: string;
  orderId: string;
  customer: PaymentCustomer;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId: string;
  provider: string;
  paymentDate: string;
  lastUpdated: string;
  failureReason?: string;
  refund?: PaymentRefund;
};
