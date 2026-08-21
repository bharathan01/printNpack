import Image from "next/image";
import { LockKeyhole } from "lucide-react";

interface OrderSummaryProps {
  subtotal: number;
  delivery: number;
  tax: number;
}

export default function OrderSummary({
  subtotal,
  delivery,
  tax,
}: OrderSummaryProps) {
  const total = subtotal + delivery + tax;

  return (
    <aside
      className="
        rounded-[18px]
        border
        border-brand-border/50
        bg-brand-white
        p-5
        shadow-sm
        sm:p-6
      "
    >
      <h2 className="text-[20px] font-bold text-brand-green-dark">
        Order Summary
      </h2>

      {/* Example Product */}
      <div className="mt-5 flex gap-3">
        <div
          className="
            relative
            h-16
            w-16
            shrink-0
            overflow-hidden
            rounded-lg
            bg-brand-beige
          "
        >
          <Image
            src="/assets/products/bag-1.jpg"
            alt="Premium Paper Bag"
            fill
            className="object-cover"
          />
        </div>

        <div className="min-w-0">
          <h3 className="line-clamp-1 text-[14px] font-semibold text-brand-green-dark">
            Premium Custom Paper Bags
          </h3>

          <p className="mt-1 text-[12px] text-brand-muted-green">
            500 pieces × $0.85
          </p>
        </div>
      </div>

      {/* Pricing */}
      <div className="mt-6 space-y-3 text-[13px]">
        <div className="flex justify-between">
          <span className="text-brand-muted-green">Subtotal</span>
          <span className="font-medium text-brand-green-dark">
            ${subtotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-brand-muted-green">Shipping</span>

          <span className="font-medium text-brand-green-dark">
            {delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-brand-muted-green">Tax</span>

          <span className="font-medium text-brand-green-dark">
            ${tax.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Total */}
      <div
        className="
          mt-5
          flex
          items-center
          justify-between
          border-t
          border-brand-border/50
          pt-5
        "
      >
        <span className="font-semibold text-brand-green-dark">
          Total
        </span>

        <span className="text-[24px] font-bold text-brand-green">
          ${total.toFixed(2)}
        </span>
      </div>

      {/* Pay */}
      <button
        type="button"
        className="
          mt-6
          flex
          h-12
          w-full
          items-center
          justify-center
          gap-2
          rounded-full
          bg-brand-green
          text-[14px]
          font-semibold
          text-brand-white
          transition
          hover:bg-brand-green-dark
          hover:shadow-lg
        "
      >
        <LockKeyhole size={16} />
        Pay Now
      </button>

      <p className="mt-4 text-center text-[11px] text-brand-muted-green">
        Your order details will be securely processed.
      </p>
    </aside>
  );
}