"use client";

import { AddressFormData } from "@/types/client/checkout";
import { useEffect, useState } from "react";


interface AddAddressFormProps {
  address?: AddressFormData | null;
  onCancel?: () => void;
  onSave?: (address: AddressFormData) => void;
}

export default function AddAddressForm({
  address,
  onCancel,
  onSave,
}: AddAddressFormProps) {
  const [formData, setFormData] = useState<AddressFormData>({
    name: "",
    phone: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    postalCode: "",
    state: "",
    country: "",
  });

  useEffect(() => {
    if (address) {
      setFormData(address);
    } else {
      setFormData({
        name: "",
        phone: "",
        email: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        postalCode: "",
        state: "",
        country: "",
      });
    }
  }, [address]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSave?.(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        mt-5
        rounded-xl
        border
        border-brand-border/50
        bg-brand-beige/30
        p-4
        sm:p-5
      "
    >
      <div className="mb-5">
        <h3 className="text-[16px] font-semibold text-brand-green-dark">
          {address ? "Edit Address" : "Add New Address"}
        </h3>

        <p className="mt-1 text-[13px] text-brand-muted-green">
          Enter your contact and delivery details.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+971 50 123 4567"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* Address */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Address
          </label>

          <input
            type="text"
            name="addressLine1"
            value={formData.addressLine1}
            onChange={handleChange}
            placeholder="House number, street, building"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* Apartment / Landmark */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Apartment, Suite, Landmark{" "}
            <span className="font-normal text-brand-muted-green">(optional)</span>
          </label>

          <input
            type="text"
            name="addressLine2"
            value={formData.addressLine2 ?? ""}
            onChange={handleChange}
            placeholder="Apartment, floor, landmark"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* City */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            City
          </label>

          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* Postal Code */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Postal Code
          </label>

          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="Postal code"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* State */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            State / Region
          </label>

          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="State"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>

        {/* Country */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Country
          </label>

          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="Country"
            className="
              h-11
              w-full
              rounded-lg
              border
              border-brand-border
              bg-brand-white
              px-3
              text-[13px]
              outline-none
              transition
              focus:border-brand-green
            "
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="
            h-11
            rounded-full
            border
            border-brand-border
            px-5
            text-[13px]
            font-semibold
            text-brand-muted-green
            transition
            hover:border-brand-green
            hover:text-brand-green
          "
        >
          Cancel
        </button>

        <button
          type="submit"
          className="
            h-11
            rounded-full
            bg-brand-green
            px-6
            text-[13px]
            font-semibold
            text-brand-white
            transition
            hover:bg-brand-green-dark
          "
        >
          {address ? "Update Address" : "Save Address"}
        </button>
      </div>
    </form>
  );
}
