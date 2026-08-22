"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Palette, PackageCheck, X } from "lucide-react";
import ImageUploader from "@/components/ui/ImageUploader";

export type DesignType = "regular" | "custom";
export type PurchaseFlow = "cart" | "checkout";

interface DesignChoiceModalProps {
  isOpen: boolean;
  flow: PurchaseFlow | null;
  onClose: () => void;
  onConfirm: (designType: DesignType, customImages: File[]) => void;
}

export default function DesignChoiceModal({
  isOpen,
  flow,
  onClose,
  onConfirm,
}: DesignChoiceModalProps) {
  const [step, setStep] = useState<"choice" | "custom">("choice");
  const [customImages, setCustomImages] = useState<File[]>([]);

  // Reset back to the first step every time the modal is reopened.
  useEffect(() => {
    if (isOpen) {
      setStep("choice");
      setCustomImages([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const flowLabel = flow === "cart" ? "cart" : "checkout";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      {/* Backdrop Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-brand-green-dark/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="relative z-10 max-h-full w-full max-w-lg overflow-y-auto rounded-xl border border-brand-border/40 bg-brand-white p-6 shadow-2xl transition-all duration-300 animate-in fade-in zoom-in-95"
        role="dialog"
        aria-modal="true"
        aria-labelledby="design-choice-title"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1.5 text-brand-muted-green transition hover:bg-brand-beige/60 hover:text-brand-green-dark"
        >
          <X size={18} />
        </button>

        {step === "choice" ? (
          <>
            <h2
              id="design-choice-title"
              className="pr-8 text-lg font-bold text-brand-green-dark"
            >
              How would you like this product?
            </h2>

            <p className="mt-2 text-[14px] leading-relaxed text-brand-muted-green">
              Choose a regular product or upload your own artwork for custom
              printing before continuing to {flowLabel}.
            </p>

            <div className="mt-5 space-y-3">
              {/* Regular */}
              <button
                type="button"
                onClick={() => onConfirm("regular", [])}
                className="group flex w-full items-start gap-4 rounded-xl border border-brand-border/50 bg-brand-white p-4 text-left transition-all duration-200 hover:border-brand-green hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-beige text-brand-green">
                  <PackageCheck size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold text-brand-green-dark">
                    Regular
                  </h3>
                  <p className="mt-1 text-[12px] leading-[1.5] text-brand-muted-green">
                    Standard product with no printing. Continue straight to{" "}
                    {flowLabel}.
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="mt-1 shrink-0 text-brand-muted-green transition-colors group-hover:text-brand-green"
                />
              </button>

              {/* Custom Design */}
              <button
                type="button"
                onClick={() => setStep("custom")}
                className="group flex w-full items-start gap-4 rounded-xl border border-brand-border/50 bg-brand-white p-4 text-left transition-all duration-200 hover:border-brand-green hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-beige text-brand-green">
                  <Palette size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold text-brand-green-dark">
                    Custom Design
                  </h3>
                  <p className="mt-1 text-[12px] leading-[1.5] text-brand-muted-green">
                    Upload your logo or artwork and we will print it on your
                    order.
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="mt-1 shrink-0 text-brand-muted-green transition-colors group-hover:text-brand-green"
                />
              </button>
            </div>
          </>
        ) : (
          <>
            <h2
              id="design-choice-title"
              className="pr-8 text-lg font-bold text-brand-green-dark"
            >
              Upload your design
            </h2>

            <p className="mt-2 text-[14px] leading-relaxed text-brand-muted-green">
              Add at least one image of your logo or artwork. Our team will
              confirm print placement before production.
            </p>

            <div className="mt-5">
              <ImageUploader
                label="Design Files"
                onChange={setCustomImages}
              />
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={() => {
                  setCustomImages([]);
                  setStep("choice");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-brand-border/40 bg-brand-beige/20 px-5 py-3 text-[13px] font-semibold text-brand-green-dark transition-all duration-200 hover:bg-brand-beige/50 sm:w-auto"
              >
                <ArrowLeft size={15} />
                Back
              </button>

              <button
                type="button"
                disabled={customImages.length === 0}
                onClick={() => onConfirm("custom", customImages)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-green-dark px-5 py-3 text-[13px] font-semibold text-brand-white shadow-md transition-all duration-200 hover:bg-brand-green disabled:cursor-not-allowed disabled:bg-brand-muted-green/40 disabled:shadow-none sm:w-auto"
              >
                <Check size={15} />
                Continue to {flowLabel}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
