"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { savedAddresses } from "@/constants/data/checkout";
import SavedAddressCard from "./SavedAddressCard";
import { Address, AddressFormData } from "@/types/client/checkout";
import AddAddressForm from "./AddAddressForm";


export default function CheckoutAddress() {
  const [addresses, setAddresses] = useState<Address[]>(savedAddresses);

  const [selectedAddress, setSelectedAddress] = useState<number | null>(
    savedAddresses[0]?.id ?? null,
  );

  const [showAddressForm, setShowAddressForm] = useState(false);

  const [editingAddress, setEditingAddress] = useState<AddressFormData | null>(
    null,
  );

  const handleAddNew = () => {
    setEditingAddress(null);
    setShowAddressForm(true);
  };

  const handleEdit = (address: AddressFormData) => {
    setEditingAddress(address);
    setShowAddressForm(true);
  };

  const handleSaveAddress = (formData: AddressFormData) => {
    if (editingAddress?.id) {
      setAddresses((current) =>
        current.map((address) =>
          address.id === editingAddress.id
            ? {
                ...formData,
                id: editingAddress.id,
              }
            : address,
        ),
      );
    } else {
      const newAddress = {
        ...formData,
        id: Date.now(),
      };

      setAddresses((current) => [...current, newAddress]);

      setSelectedAddress(newAddress.id);
    }

    setShowAddressForm(false);
    setEditingAddress(null);
  };

  return (
    <section
      className="
        rounded-[18px]
        border
        border-brand-border/50
        bg-brand-white
        p-5
        sm:p-6
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-bold text-brand-green-dark">
            Shipping Address
          </h2>

          <p className="mt-1 text-[13px] text-brand-muted-green">
            Select a saved address or add a new one.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddNew}
          className="
            inline-flex
            shrink-0
            items-center
            gap-2
            rounded-full
            border
            border-brand-green
            px-4
            py-2
            text-[12px]
            font-semibold
            text-brand-green
            transition
            hover:bg-brand-green
            hover:text-brand-white
          "
        >
          <Plus size={15} />
          Add New
        </button>
      </div>

      {/* Saved Addresses */}
      {addresses.length > 0 && (
        <div className="mt-5 grid gap-3">
          {addresses.map((address) => (
            <SavedAddressCard
              key={address.id}
              address={address}
              selected={selectedAddress === address.id}
              onSelect={() => {
                setSelectedAddress(address.id ?? null);
              }}
              onEdit={() => handleEdit(address)}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Form */}
      {showAddressForm && (
        <AddAddressForm
          address={editingAddress}
          onCancel={() => {
            setShowAddressForm(false);
            setEditingAddress(null);
          }}
          onSave={handleSaveAddress}
        />
      )}
    </section>
  );
}
