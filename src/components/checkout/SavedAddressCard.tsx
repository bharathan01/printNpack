"use client";

import { Check, Pencil } from "lucide-react";

import type { AddressFormData } from "@/types/client/checkout";

interface SavedAddressCardProps {
  address: AddressFormData;
  selected: boolean;
  onSelect: () => void;
  onEdit: () => void;
}

export default function SavedAddressCard({
  address,
  selected,
  onSelect,
  onEdit,
}: SavedAddressCardProps) {
  return (
    <div
      className={`
        relative
        rounded-xl
        border
        p-4
        transition

        ${
          selected
            ? "border-brand-green bg-brand-beige/30"
            : "border-brand-border/50 bg-brand-white"
        }
      `}
    >
      <button
        type="button"
        onClick={onSelect}
        className="absolute inset-0 rounded-xl"
        aria-label={`Select ${address.name}'s address`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-semibold text-brand-green-dark">
              {address.name}
            </h3>

            {selected && (
              <span
                className="
                  flex
                  h-5
                  w-5
                  items-center
                  justify-center
                  rounded-full
                  bg-brand-green
                  text-brand-white
                "
              >
                <Check size={12} />
              </span>
            )}
          </div>

          <p className="mt-2 text-[13px] leading-relaxed text-brand-muted-green">
            {address.addressLine1}
            <br />
            {address.addressLine2 && (
              <>
                {address.addressLine2}
                <br />
              </>
            )}
            {address.city}, {address.state} {address.postalCode}
            <br />
            {address.country}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-brand-muted-green">
            <span>{address.phone}</span>
            <span>{address.email}</span>
          </div>
        </div>

        {/* Edit */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onEdit();
          }}
          className="
            relative
            z-10
            inline-flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-brand-border
            text-brand-green
            transition
            hover:border-brand-green
            hover:bg-brand-green
            hover:text-brand-white
          "
          aria-label={`Edit ${address.name}'s address`}
        >
          <Pencil size={15} />
        </button>
      </div>
    </div>
  );
}
