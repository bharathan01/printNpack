"use client";

import { Mail, Phone, Calendar, CreditCard, Hash, Building2, AlertTriangle, RotateCcw } from "lucide-react";
import { paymentStatusConfig } from "@/config/payment";
import type { Payment } from "@/types/payment";

interface PaymentDetailDrawerProps {
  payment: Payment | null;
  onClose: () => void;
}

export default function PaymentDetailDrawer({ payment, onClose }: PaymentDetailDrawerProps) {
  if (!payment) return null;

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-brand-green-dark/60 backdrop-blur-sm transition-opacity duration-300"
        aria-hidden="true"
      />
      <div className="relative z-10 h-full w-full max-w-lg bg-brand-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-350">
        <div className="flex items-center justify-between border-b border-brand-border/20 pb-4">
          <div>
            <span className="text-xs font-bold text-brand-muted-green tracking-wider uppercase">{payment.id}</span>
            <h3 className="text-xl font-bold text-brand-green-dark">Payment Details</h3>
          </div>
          <button onClick={onClose} className="text-brand-muted-green hover:text-brand-green text-sm font-semibold">Close</button>
        </div>

        <div className="mt-6 space-y-4 rounded-xl bg-brand-beige/25 p-4 border border-brand-border/20">
          <h4 className="font-semibold text-brand-green">Payment Information</h4>
          <div className="space-y-2 text-sm text-brand-green-dark">
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Payment ID:</span>
              <span className="font-mono text-xs">{payment.id}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Order ID:</span>
              <span className="font-mono text-xs">{payment.orderId}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Amount:</span>
              <span className="font-semibold">₹{payment.amount.toLocaleString("en-IN")} {payment.currency}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Method:</span>
              <span className="flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5" />{payment.method}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Status:</span>
              <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${paymentStatusConfig[payment.status].className}`}>{payment.status}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Transaction ID:</span>
              <span className="font-mono text-xs flex items-center gap-1.5"><Hash className="h-3.5 w-3.5" />{payment.transactionId}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Provider:</span>
              <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" />{payment.provider}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Payment Date:</span>
              <span className="flex items-center gap-1.5 text-brand-muted-green"><Calendar className="h-3.5 w-3.5" />{formatDate(payment.paymentDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Last Updated:</span>
              <span className="flex items-center gap-1.5 text-brand-muted-green"><Calendar className="h-3.5 w-3.5" />{formatDate(payment.lastUpdated)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4 rounded-xl bg-brand-beige/25 p-4 border border-brand-border/20">
          <h4 className="font-semibold text-brand-green">Customer Information</h4>
          <div className="space-y-2 text-sm text-brand-green-dark">
            <div className="flex items-center gap-2">
              <span className="font-medium min-w-32">Name:</span>
              <span>{payment.customer.isRegistered ? payment.customer.name : "Visitor"}</span>
            </div>
            {payment.customer.isRegistered && (
              <>
                <div className="flex items-center gap-2">
                  <span className="font-medium min-w-32">Email:</span>
                  <a href={`mailto:${payment.customer.email}`} className="text-brand-green hover:underline flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />{payment.customer.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium min-w-32">Phone:</span>
                  <a href={`tel:${payment.customer.phone}`} className="text-brand-green hover:underline flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />{payment.customer.phone}
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        {payment.failureReason && (
          <div className="mt-6 space-y-2 rounded-xl bg-red-50 p-4 border border-red-200/40">
            <h4 className="font-semibold text-red-800 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />Failure Reason
            </h4>
            <p className="text-sm text-red-700 leading-relaxed">{payment.failureReason}</p>
          </div>
        )}

        {payment.refund && (
          <div className="mt-6 space-y-4 rounded-xl bg-purple-50 p-4 border border-purple-200/40">
            <h4 className="font-semibold text-purple-800 flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />Refund Details
            </h4>
            <div className="space-y-2 text-sm text-purple-900">
              <div className="flex items-center gap-2">
                <span className="font-medium min-w-32">Refund Amount:</span>
                <span className="font-semibold">₹{payment.refund.amount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium min-w-32">Refund Status:</span>
                <span>{payment.refund.status}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium min-w-32">Refund Date:</span>
                <span>{payment.refund.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium min-w-32">Reason:</span>
                <span>{payment.refund.reason}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
