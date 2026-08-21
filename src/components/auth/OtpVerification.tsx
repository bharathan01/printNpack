"use client";

import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

interface OtpVerificationProps {
  email: string;
  onVerify: (otp: string) => void;
  onBack: () => void;
}

export default function OtpVerification({
  email,
  onVerify,
  onBack,
}: OtpVerificationProps) {
  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setInterval(() => {
      setSeconds((current) => current - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const handleVerify = (event: React.FormEvent) => {
    event.preventDefault();

    if (otp.length !== 6) return;

    onVerify(otp);
  };

  const handleResend = () => {
    setSeconds(30);
    setOtp("");

    console.log("Resend OTP to:", email);

    // API call to resend OTP
  };

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="
          mb-6
          inline-flex
          items-center
          gap-2
          text-[13px]
          font-medium
          text-brand-muted-green
          transition
          hover:text-brand-green
        "
      >
        <ArrowLeft size={16} />

        Change email
      </button>

      <div className="mb-8">
        <h1 className="mt-5 text-[30px] font-bold text-brand-green-dark">
          Verify your email
        </h1>

        <p className="mt-2 text-[14px] leading-relaxed text-brand-muted-green">
          We sent a 6-digit verification code to
        </p>

        <p className="mt-1 text-[14px] font-semibold text-brand-green-dark">
          {email}
        </p>
      </div>

      <form onSubmit={handleVerify}>
        <label
          htmlFor="otp"
          className="
            mb-2
            block
            text-[13px]
            font-semibold
            text-brand-green-dark
          "
        >
          Enter verification code
        </label>

        <input
          id="otp"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={otp}
          onChange={(event) =>
            setOtp(event.target.value.replace(/\D/g, ""))
          }
          placeholder="000000"
          className="
            h-14
            w-full
            rounded-xl
            border
            border-brand-border
            bg-brand-white
            px-4
            text-center
            text-[22px]
            font-bold
            tracking-[0.5em]
            text-brand-green-dark
            outline-none
            transition
            placeholder:tracking-[0.3em]
            placeholder:text-brand-muted-green/40
            focus:border-brand-green
            focus:ring-2
            focus:ring-brand-green/10
          "
        />

        <button
          type="submit"
          disabled={otp.length !== 6}
          className="
            mt-4
            flex
            h-12
            w-full
            items-center
            justify-center
            rounded-xl
            bg-brand-green
            text-[14px]
            font-semibold
            text-brand-white
            transition
            hover:bg-brand-green-dark
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          Verify & Continue
        </button>
      </form>

      <div className="mt-6 text-center">
        {seconds > 0 ? (
          <p className="text-[13px] text-brand-muted-green">
            You can resend the code in{" "}
            <span className="font-semibold text-brand-green">
              {seconds}s
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="
              text-[13px]
              font-semibold
              text-brand-green
              hover:text-brand-green-dark
            "
          >
            Resend OTP
          </button>
        )}
      </div>
    </div>
  );
}