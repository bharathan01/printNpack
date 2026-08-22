"use client";

import { useMemo } from "react";
import { DollarSign, CheckCircle, Clock, XCircle, RotateCcw, TrendingUp } from "lucide-react";
import StatCard from "@/components/common/StatCard";
import type { Payment } from "@/types/payment";

interface PaymentStatsProps {
  payments: Payment[];
}

export default function PaymentStats({ payments }: PaymentStatsProps) {
  const stats = useMemo(() => {
    const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
    const successful = payments.filter((p) => p.status === "Successful").length;
    const pending = payments.filter((p) => p.status === "Pending" || p.status === "Processing").length;
    const failed = payments.filter((p) => p.status === "Failed").length;
    const refundedAmount = payments
      .filter((p) => p.status === "Refunded" || p.status === "Partially Refunded")
      .reduce((sum, p) => (p.refund ? sum + p.refund.amount : sum), 0);
    const completedAttempts = payments.filter(
      (p) => p.status === "Successful" || p.status === "Failed"
    ).length;
    const successRate = completedAttempts > 0 ? Math.round((successful / completedAttempts) * 100) : 0;

    return { totalAmount, successful, pending, failed, refundedAmount, successRate };
  }, [payments]);

  const formatCurrency = (val: number) =>
    `₹${val.toLocaleString("en-IN")}`;

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard icon={DollarSign} label="Total Payment Amount" value={formatCurrency(stats.totalAmount)} />
      <StatCard icon={CheckCircle} label="Successful Payments" value={stats.successful.toString()} />
      <StatCard icon={Clock} label="Pending Payments" value={stats.pending.toString()} />
      <StatCard icon={XCircle} label="Failed Payments" value={stats.failed.toString()} />
      <StatCard icon={RotateCcw} label="Refunded Amount" value={formatCurrency(stats.refundedAmount)} />
      <StatCard icon={TrendingUp} label="Success Rate" value={`${stats.successRate}%`} />
    </section>
  );
}
