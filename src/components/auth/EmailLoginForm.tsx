"use client";

import { Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

interface EmailLoginFormProps {
  onSubmit: (email: string) => void;
}

export default function EmailLoginForm({
  onSubmit,
}: EmailLoginFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!email.trim()) return;

    onSubmit(email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label
        htmlFor="email"
        className="
          mb-2
          block
          text-[13px]
          font-semibold
          text-brand-green-dark
        "
      >
        Your email address
      </label>

      <div className="relative">
        <Mail
          size={18}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-brand-muted-green
          "
        />

        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          required
          className="
            h-12
            w-full
            rounded-xl
            border
            border-brand-border
            bg-brand-white
            pl-11
            pr-4
            text-[14px]
            text-brand-green-dark
            outline-none
            transition
            placeholder:text-brand-muted-green/70
            focus:border-brand-green
            focus:ring-2
            focus:ring-brand-green/10
          "
        />
      </div>

      <button
        type="submit"
        className="
          mt-4
          flex
          h-12
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-brand-green
          text-[14px]
          font-semibold
          text-brand-white
          transition-all
          duration-300
          hover:bg-brand-green-dark
          hover:shadow-lg
        "
      >
        Send OTP

        <ArrowRight size={17} />
      </button>
    </form>
  );
}