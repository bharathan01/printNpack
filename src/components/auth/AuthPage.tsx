"use client";

import { useState } from "react";

import AuthHero from "./AuthHero";
import EmailLoginForm from "./EmailLoginForm";
import OtpVerification from "./OtpVerification";
import GoogleLoginButton from "./GoogleLoginButton";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (userEmail: string) => {
    setEmail(userEmail);
    setOtpSent(true);

    // API call to send OTP
    console.log("Send OTP to:", userEmail);
  };

  const handleVerifyOtp = (otp: string) => {
    console.log({
      email,
      otp,
    });

    // Verify OTP API
    // Redirect user after success
  };

  const handleBack = () => {
    setOtpSent(false);
  };

  return (
    <main
      className="
        min-h-screen
        bg-brand-beige
        px-4
        py-6
        sm:px-6
        sm:py-8
        flex
        items-center
        justify-center
      "
    >
      <div
        className="
          grid
          w-full
          max-w-6xl
          overflow-hidden
          rounded-[28px]
          border
          border-brand-border/40
          bg-brand-white
          shadow-xl
          lg:grid-cols-[1fr_1.1fr]
        "
      >
        <AuthHero />

        <section
          className="
            flex
            min-h-[500px]
            sm:min-h-[550px]
            items-center
            justify-center
            px-5
            py-10
            sm:px-10
            lg:px-16
          "
        >
          <div className="w-full max-w-md">
            {!otpSent ? (
              <>
                <div className="mb-8">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-brand-green">
                    Welcome to LuxePack
                  </span>
                  <h1 className="mt-1 text-[30px] font-bold text-brand-green-dark sm:text-[36px] tracking-tight">
                    Welcome back
                  </h1>

                  <p className="mt-2 text-[14px] leading-relaxed text-brand-muted-green">
                    Enter your email address to sign in or create a new account.
                  </p>
                </div>

                <EmailLoginForm onSubmit={handleSendOtp} />

                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-brand-border/60" />

                  <span className="text-[11px] text-brand-muted-green">OR</span>

                  <div className="h-px flex-1 bg-brand-border/60" />
                </div>

                <GoogleLoginButton />

                <p className="mt-6 text-center text-[12px] leading-relaxed text-brand-muted-green">
                  By continuing, you agree to our Terms of Service and Privacy
                  Policy.
                </p>
              </>
            ) : (
              <OtpVerification
                email={email}
                onVerify={handleVerifyOtp}
                onBack={handleBack}
              />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
