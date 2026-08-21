"use client";

import { Mail, Phone, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function CheckoutContact() {
  const [email, setEmail] = useState("");
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    if (email) {
      setVerified(true);
    }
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
      <h2 className="text-[20px] font-bold text-brand-green-dark">
        Contact Details
      </h2>

      <p className="mt-1 text-[13px] text-brand-muted-green">
        We'll use these details to send your order confirmation.
      </p>

      <div className="mt-5 grid gap-4">
        {/* Email */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Email Address
          </label>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Mail
                size={17}
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-brand-muted-green
                "
              />

              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setVerified(false);
                }}
                placeholder="Enter your email"
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-brand-border
                  bg-brand-beige/30
                  pl-10
                  pr-3
                  text-[13px]
                  outline-none
                  transition
                  focus:border-brand-green
                "
              />
            </div>

            <button
              type="button"
              onClick={handleVerify}
              className={`
                h-11
                shrink-0
                rounded-xl
                px-4
                text-[13px]
                font-semibold
                transition

                ${
                  verified
                    ? "bg-brand-green text-brand-white"
                    : "border border-brand-green text-brand-green hover:bg-brand-green hover:text-brand-white"
                }
              `}
            >
              {verified ? "Verified" : "Verify"}
            </button>
          </div>

          {verified && (
            <div className="mt-2 flex items-center gap-1.5 text-[12px] text-brand-green">
              <ShieldCheck size={14} />
              Email verified successfully
            </div>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-brand-green-dark">
            Phone Number
          </label>

          <div className="relative">
            <Phone
              size={17}
              className="
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-brand-muted-green
              "
            />

            <input
              type="tel"
              placeholder="Enter your phone number"
              className="
                h-11
                w-full
                rounded-xl
                border
                border-brand-border
                bg-brand-beige/30
                pl-10
                pr-3
                text-[13px]
                outline-none
                transition
                focus:border-brand-green
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
