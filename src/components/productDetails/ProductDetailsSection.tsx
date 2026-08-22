"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  Palette,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";
import { ProductDetailsProps } from "@/types/client/page";
import { useRouter } from "next/navigation";
import DesignChoiceModal, {
  DesignType,
  PurchaseFlow,
} from "@/components/productDetails/DesignChoiceModal";

export default function ProductDetailsSection({
  product,
}: ProductDetailsProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [purchaseFlow, setPurchaseFlow] = useState<PurchaseFlow | null>(null);
  const router = useRouter();
  const unit = product.unit || "piece";

  const handleNext = () => {
    setActiveImage((current) =>
      current === product.images.length - 1 ? 0 : current + 1,
    );
  };

  const handlePrevious = () => {
    setActiveImage((current) =>
      current === 0 ? product.images.length - 1 : current - 1,
    );
  };

  const continuePurchase = (designType: DesignType, customImages: File[]) => {
    if (!purchaseFlow) return;

    const basePath = purchaseFlow === "cart" ? "/cart" : "/checkout";
    const params = new URLSearchParams({ design: designType });

    if (designType === "custom") {
      params.set("designFiles", String(customImages.length));
    }

    router.push(`${basePath}/${product.slug}?${params.toString()}`);
    setPurchaseFlow(null);
  };

  return (
    <section className="w-full bg-brand-white px-3 py-8 sm:px-5 sm:py-12 lg:px-8">
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-[1400px]
          gap-8
          lg:grid-cols-[1.05fr_0.95fr]
          lg:gap-12
        "
      >
        {/* ================= IMAGE GALLERY ================= */}
        <div className="min-w-0">
          {/* Main Image */}
          <div
            className="
              group
              relative
              aspect-square
              overflow-hidden
              rounded-[20px]
              bg-brand-beige
              sm:aspect-[1/0.9]
            "
          >
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              className="
                object-cover
                transition-transform
                duration-500
                group-hover:scale-[1.03]
              "
            />

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous image"
                  className="
                    absolute
                    left-4
                    top-1/2
                    flex
                    h-10
                    w-10
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-full
                    bg-brand-white/90
                    text-brand-green-dark
                    shadow-sm
                    transition
                    hover:bg-brand-green
                    hover:text-brand-white
                  "
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="
                    absolute
                    right-4
                    top-1/2
                    flex
                    h-10
                    w-10
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-full
                    bg-brand-white/90
                    text-brand-green-dark
                    shadow-sm
                    transition
                    hover:bg-brand-green
                    hover:text-brand-white
                  "
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Images */}
          {product.images.length > 1 && (
            <div
              className="
                mt-4
                flex
                gap-3
                overflow-x-auto
                pb-1
                no-scrollbar
              "
            >
              {product.images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`
                    relative
                    h-20
                    w-20
                    shrink-0
                    overflow-hidden
                    rounded-xl
                    border-2
                    transition-all

                    ${
                      activeImage === index
                        ? "border-brand-green"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }
                  `}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ================= PRODUCT INFO ================= */}
        <div className="flex flex-col ">
          {product.category && (
            <p className="caption uppercase tracking-[0.16em] text-brand-muted-green">
              {product.category}
            </p>
          )}

          <h1
            className="
              mt-3
              text-[32px]
              font-bold
              leading-[1.1]
              tracking-[-0.03em]
              text-brand-green-dark
              sm:text-[42px]
              lg:text-[48px]
            "
          >
            {product.name}
          </h1>
          <p className="mt-2 body-smd max-w-[650px] text-brand-muted-green">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-6 border-y border-brand-border/50 py-5">
            <p className="caption uppercase tracking-[0.14em] text-brand-muted-green">
              Starting from
            </p>

            <div className="mt-2 flex flex-wrap items-end gap-3">
              {/* Price */}
              <div className="flex items-end gap-2">
                <span className="text-[32px] font-bold text-brand-green">
                  ${product.price.toFixed(2)}
                </span>

                <span className="pb-1 text-[14px] text-brand-muted-green">
                  / {unit}
                </span>
              </div>

              {/* MOQ */}
              <div
                className="
      mb-1
      flex
      items-center
      gap-1.5
      rounded-lg
      bg-brand-beige
      px-3
      py-1.5
    "
              >
                <span className="text-[16px] font-bold text-brand-green-dark">
                  {product.moq}
                </span>

                <span className="text-[11px] font-medium uppercase tracking-wide text-brand-muted-green">
                  MOQ
                </span>
              </div>
            </div>

            <p className="mt-1 caption text-brand-muted-green">
              Final pricing may vary based on quantity, material, size and
              customization.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 ">
            {/* Quantity */}
            <div
              className="
      flex
      h-11
      items-center
      justify-center
      rounded-full
      border
      border-brand-border
      bg-brand-white
    "
            >
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => (current > 1 ? current - 1 : 1))
                }
                className="
        flex
        h-full
        flex-1
        items-center
        justify-center
        text-brand-muted-green
        transition
        hover:text-brand-green
      "
              >
                <Minus size={16} />
              </button>

              <span
                className="
        flex
        w-10
        items-center
        justify-center
        text-[14px]
        font-semibold
        text-brand-green-dark
      "
              >
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((current) => current + 1)}
                className="
        flex
        h-full
        flex-1
        items-center
        justify-center
        text-brand-muted-green
        transition
        hover:text-brand-green
      "
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              className="
                flex
                h-11
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-brand-green
                px-4
                text-[13px]
                font-semibold
                text-brand-green
                transition-all
                duration-300
                hover:bg-brand-green
                hover:text-brand-white
              "
              onClick={() => setPurchaseFlow("cart")}
            >
              <ShoppingCart size={16} />
              Add to Cart
            </button>

            {/* Buy Now */}
            <button
              type="button"
              onClick={() => setPurchaseFlow("checkout")}
              className="
      flex
      h-11
      items-center
      justify-center
      gap-2
      rounded-full
      bg-brand-green-dark
      px-4
      text-[13px]
      font-semibold
      text-brand-white
      transition-all
      duration-300
      hover:bg-brand-green
      hover:shadow-md
    "
            >
              <ShoppingBag size={16} />
              Buy Now
            </button>

            {/* Get a Quote */}
            <Link
              href="/contact-us"
              className="
      flex
      h-11
      items-center
      justify-center
      gap-2
      rounded-full
      bg-brand-green
      px-4
      text-[13px]
      font-semibold
      text-brand-white
      transition-all
      duration-300
      hover:bg-brand-green-dark
      hover:shadow-md
    "
            >
              <FileText size={16} />
              Get a Quote
            </Link>
          </div>

          {/* Main CTA */}

          <p className="mt-3 caption text-brand-muted-green">
            Need custom sizes, printing or bulk quantities? Request a
            personalized quote from our team.
          </p>
          <div className="mt-6 space-y-4">
            {/* Service Features */}
            <div
              className="
      grid
      grid-cols-2
      gap-3
      sm:gap-4
    "
            >
              {/* Free Delivery */}
              <div
                className="
        flex
        items-start
        gap-3
        rounded-xl
        border
        border-brand-border/50
        bg-brand-white
        p-3
        transition
        hover:border-brand-green/40
        hover:shadow-sm
      "
              >
                <div
                  className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-brand-beige
          text-brand-green
        "
                >
                  <Truck size={17} />
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-brand-green-dark">
                    Free Delivery
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.4] text-brand-muted-green">
                    Available on eligible bulk orders.
                  </p>
                </div>
              </div>

              {/* Custom Printing */}
              <div
                className="
        flex
        items-start
        gap-3
        rounded-xl
        border
        border-brand-border/50
        bg-brand-white
        p-3
        transition
        hover:border-brand-green/40
        hover:shadow-sm
      "
              >
                <div
                  className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-brand-beige
          text-brand-green
        "
                >
                  <Palette size={17} />
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-brand-green-dark">
                    Custom Printing
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.4] text-brand-muted-green">
                    Add your logo and brand design.
                  </p>
                </div>
              </div>

              {/* Bulk Orders */}
              <div
                className="
        flex
        items-start
        gap-3
        rounded-xl
        border
        border-brand-border/50
        bg-brand-white
        p-3
        transition
        hover:border-brand-green/40
        hover:shadow-sm
      "
              >
                <div
                  className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-brand-beige
          text-brand-green
        "
                >
                  <PackageCheck size={17} />
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-brand-green-dark">
                    Bulk Orders
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.4] text-brand-muted-green">
                    Better pricing for larger quantities.
                  </p>
                </div>
              </div>

              {/* Quality Assured */}
              <div
                className="
        flex
        items-start
        gap-3
        rounded-xl
        border
        border-brand-border/50
        bg-brand-white
        p-3
        transition
        hover:border-brand-green/40
        hover:shadow-sm
      "
              >
                <div
                  className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-brand-beige
          text-brand-green
        "
                >
                  <ShieldCheck size={17} />
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-brand-green-dark">
                    Quality Assured
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.4] text-brand-muted-green">
                    Carefully checked before dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom Product Information */}
      </div>

      <DesignChoiceModal
        isOpen={purchaseFlow !== null}
        flow={purchaseFlow}
        onClose={() => setPurchaseFlow(null)}
        onConfirm={continuePurchase}
      />
    </section>
  );
}
