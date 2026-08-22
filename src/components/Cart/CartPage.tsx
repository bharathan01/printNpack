"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, Package, ShoppingBag, Phone } from "lucide-react";
import { useState } from "react";
import { CartItem } from "@/types/client/page";
import { initialCartItems } from "@/constants/data/products";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);

  const updateQuantity = (id: number, value: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, value),
            }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const delivery = subtotal > 500 ? 0 : 25;

  const tax = subtotal * 0.05;

  const total = subtotal + delivery + tax;

  return (
    <main className="min-h-screen bg-brand-beige py-8 sm:py-12">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="mt-2 text-[32px] font-bold text-brand-green-dark sm:text-[42px]">Shopping Cart</h1>
          </div>

          <div className="flex items-center gap-2 text-[14px] text-brand-muted-green">
            <ShoppingBag size={17} />

            <span>
              {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-[20px] border border-brand-border/50 bg-brand-white py-20 text-center">
            <ShoppingBag size={42} className="mx-auto text-brand-muted-green" />

            <h2 className="mt-5 text-[24px] font-bold text-brand-green-dark">Your cart is empty</h2>

            <p className="mt-2 text-brand-muted-green">Explore our packaging products and add them to your cart.</p>

            <Link
              href="/products"
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-brand-green
                px-6
                py-3
                text-[14px]
                font-semibold
                text-brand-white
                transition
                hover:bg-brand-green-dark
              ">
              <Package size={17} />
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* Cart Items */}
            <section
              className="
                overflow-hidden
                rounded-[20px]
                border
                border-brand-border/50
                bg-brand-white
              ">
              {/* Cart Header */}
              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-brand-border/40
                  px-5
                  py-5
                  sm:px-6
                ">
                <h2 className="text-[20px] font-bold text-brand-green-dark">Cart Items</h2>

                <button
                  type="button"
                  onClick={() => setCartItems([])}
                  className="
                    flex
                    items-center
                    gap-2
                    text-[12px]
                    font-medium
                    text-red-500
                    transition
                    hover:opacity-70
                  ">
                  <Trash2 size={14} />
                  Clear All
                </button>
              </div>

              {/* Items */}
              <div>
                {cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="
                      flex
                      gap-4
                      border-b
                      border-brand-border/40
                      p-4
                      last:border-b-0ff
                      sm:gap-5
                      sm:p-6
                    ">
                    {/* Image */}
                    <div
                      className="
                        relative
                        h-[95px]f
                        w-[90px]
                        shrink-0
                        overflow-hidden
                        rounded-xl
                        bg-brand-beige
                        sm:h-[120px]
                        sm:w-[120px]
                      ">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    {/* Product Info */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="text-[15px] font-bold text-brand-green-dark sm:text-[17px]">{item.name}</h3>

                          {item.variant && (
                            <p className="mt-1 text-[12px] text-brand-muted-green sm:text-[13px]">
                              Material: <span className="font-medium text-brand-green-dark">{item.variant}</span>
                            </p>
                          )}
                        </div>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="
                            flex
                            h-8
                            w-8
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            text-brand-muted-green
                            transition
                            hover:bg-red-50
                            hover:text-red-500
                          "
                          aria-label={`Remove ${item.name}`}>
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {/* Bottom */}
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                        {/* Price */}
                        <div>
                          <p className="text-[18px] font-bold text-brand-green">
                            ${item.price.toFixed(2)}
                            <span className="ml-1 text-[12px] font-normal text-brand-muted-green">/ {item.unit}</span>
                          </p>
                        </div>

                        {/* Quantity */}
                        <div
                          className="
                            flex
                            h-10
                            items-center
                            rounded-full
                            border
                            border-brand-border
                          ">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="
                              flex
                              h-full
                              w-9
                              items-center
                              justify-center
                              text-brand-muted-green
                              transition
                              hover:text-brand-green
                            ">
                            <Minus size={15} />
                          </button>

                          <span
                            className="
                              flex
                              min-w-[45px]
                              items-center
                              justify-center
                              text-[13px]
                              font-semibold
                              text-brand-green-dark
                            ">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="
                              flex
                              h-full
                              w-9
                              items-center
                              justify-center
                              text-brand-muted-green
                              transition
                              hover:text-brand-green
                            ">
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Summary */}
            <aside className="lg:sticky lg:top-6 lg:self-start">
              <div
                className="
                  rounded-[20px]
                  border
                  border-brand-border/50
                  bg-brand-white
                  p-5
                  shadow-sm
                  sm:p-6
                ">
                <h2 className="text-[22px] font-bold text-brand-green-dark">Order Summary</h2>

                <div className="mt-6 space-y-4 text-[14px]">
                  <div className="flex items-center justify-between text-brand-muted-green">
                    <span>Subtotal</span>

                    <span className="font-medium text-brand-green-dark">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between text-brand-muted-green">
                    <span>Estimated Delivery</span>

                    <span className="font-medium text-brand-green-dark">{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span>
                  </div>

                  <div className="flex items-center justify-between text-brand-muted-green">
                    <span>Estimated Tax</span>

                    <span className="font-medium text-brand-green-dark">${tax.toFixed(2)}</span>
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
                  ">
                  <span className="text-[16px] font-semibold text-brand-green-dark">Final Total</span>

                  <span className="text-[24px] font-bold text-brand-green">${total.toFixed(2)}</span>
                </div>

                {/* Checkout */}
                <Link
                  href={`/checkout/${"premium-custom-paper-bags"}`}
                  className="
                    mt-7
                    flex
                    h-12
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    bg-brand-green
                    px-5
                    text-[14px]
                    font-semibold
                    text-brand-white
                    transition-all
                    hover:bg-brand-green-dark
                    hover:shadow-lg
                  ">
                  <ShoppingBag size={17} />
                  Proceed to Checkout
                </Link>

                {/* Contact Button */}
                <Link
                  href="/contact-us"
                  className="
                    mt-3
                    flex
                    h-12
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    border
                    border-brand-green
                    px-5
                    text-[14px]
                    font-semibold
                    text-brand-green
                    transition-all
                    hover:bg-brand-green
                    hover:text-brand-white
                  ">
                  <Phone size={17} />
                  Contact Us
                </Link>

                <p className="mt-5 text-center text-[11px] leading-relaxed text-brand-muted-green">Need help with a bulk order or custom packaging? Contact our team for assistance.</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
