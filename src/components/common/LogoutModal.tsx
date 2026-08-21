"use client";

import { ShieldAlert } from "lucide-react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function LogoutModal({ isOpen, onClose, onConfirm }: LogoutModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="
        fixed 
        inset-0 
        z-50 
        flex 
        items-center 
        justify-center 
        px-4
      "
    >
      {/* Backdrop Overlay */}
      <div 
        onClick={onClose}
        className="
          fixed 
          inset-0 
          bg-brand-green-dark/60 
          backdrop-blur-sm 
          transition-opacity 
          duration-300
          animate-in
          fade-in
        "
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div 
        className="
          relative 
          z-10 
          w-full 
          max-w-md 
          transform 
          overflow-hidden 
          rounded-xl 
          border 
          border-brand-border/40 
          bg-brand-white 
          p-6 
          shadow-2xl 
          transition-all 
          duration-300 
          animate-in 
          fade-in 
          zoom-in-95
        "
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Icon Header */}
        <div className="flex items-center gap-4">
          <div>
            <h2 
              id="modal-title" 
              className="text-lg font-bold text-brand-green-dark"
            >
              Confirm Log Out
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="mt-4">
          <p className="text-[14px] leading-relaxed text-brand-muted-green">
            Are you sure you want to log out of the Admin Panel? You will need to re-verify your identity to access these resources.
          </p>
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="
              w-full
              rounded-2xl 
              border 
              border-brand-border/40 
              bg-brand-beige/20
              px-5 
              py-3 
              text-[13px] 
              font-semibold 
              text-brand-green-dark 
              transition-all 
              duration-200 
              hover:bg-brand-beige/50
              active:scale-98
              sm:w-auto
            "
          >
            Cancel
          </button>
          
          <button
            type="button"
            onClick={onConfirm}
            className="
              w-full
              rounded-2xl 
              bg-red-600 
              px-5 
              py-3 
              text-[13px] 
              font-semibold 
              text-white 
              shadow-md 
              shadow-red-600/10 
              transition-all 
              duration-200 
              hover:bg-red-700 
              hover:shadow-red-700/20
              active:scale-98
              sm:w-auto
            "
          >
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
