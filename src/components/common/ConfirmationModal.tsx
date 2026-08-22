"use client";

import React from "react";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  type?: "danger" | "info" | "warning";
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed with this action?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = "danger",
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  const confirmBtnStyles =
    type === "danger"
      ? "bg-red-600 hover:bg-red-700 shadow-red-600/10 hover:shadow-red-700/20 text-white"
      : "bg-brand-green hover:bg-brand-green-dark text-white";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-brand-green-dark/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="relative z-10 w-full max-w-md transform overflow-hidden rounded-xl border border-brand-border/40 bg-brand-white p-6 shadow-2xl transition-all duration-300 animate-in fade-in zoom-in-95"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Title */}
        <div className="flex items-center gap-4">
          <h2 id="modal-title" className="text-lg font-bold text-brand-green-dark">
            {title}
          </h2>
        </div>

        {/* Modal Body */}
        <div className="mt-4">
          <p className="text-[14px] leading-relaxed text-brand-muted-green">
            {message}
          </p>
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border border-brand-border/40 bg-brand-beige/20 px-5 py-3 text-[13px] font-semibold text-brand-green-dark transition-all duration-200 hover:bg-brand-beige/50 active:scale-98 sm:w-auto"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`w-full rounded-2xl px-5 py-3 text-[13px] font-semibold shadow-md transition-all duration-200 active:scale-98 sm:w-auto ${confirmBtnStyles}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
