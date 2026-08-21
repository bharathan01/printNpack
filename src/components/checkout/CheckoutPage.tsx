import CheckoutAddress from "./CheckoutAddress";
import CheckoutContact from "./CheckoutContact";
import OrderSummary from "./OrderSummary";

export default function CheckoutPage() {
  const subtotal = 425;
  const delivery = 0;
  const tax = 21.25;

  return (
    <main className="min-h-screen bg-brand-beige py-8 sm:py-12">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mt-2 text-[32px] font-bold text-brand-green-dark sm:text-[42px]">
            Complete Your Order
          </h1>
        </div>

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Left */}
          <div className="space-y-6">
            {/* <CheckoutContact /> */}

            <CheckoutAddress />
          </div>

          {/* Right */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <OrderSummary subtotal={subtotal} delivery={delivery} tax={tax} />
          </div>
        </div>
      </div>
    </main>
  );
}
