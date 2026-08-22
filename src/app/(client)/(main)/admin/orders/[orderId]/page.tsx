import BackButton from "@/components/common/BackButton";
import OrderDetailsContent from "@/components/order/OrderDetailsContent";
import { orderDetails } from "@/constants/data/orderDetails";

export default function OrderDetailsPage() {
  return (
    <div className="mx-auto w-full max-w-360 space-y-6 p-4 sm:p-6 lg:p-8">
      <BackButton
        className="group inline-flex items-center gap-3 text-brand-green transition-all hover:text-brand-green/80"
        href="/admin/orders/all"
        iconClassName="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
        label={<span className="text-lg font-semibold group-hover:underline">Back to Orders</span>}
      />
      <OrderDetailsContent order={orderDetails} />
    </div>
  );
}
