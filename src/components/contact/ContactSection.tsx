"use client";

import { Mail, MapPin, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);

    // API call here

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="w-full  py-12 sm:py-16 lg:py-20">
      <div className="mx-auto  px-4 sm:px-6 lg:px-8">
        <div
          className="
            grid
            overflow-hidden
            rounded-[28px]
            bg-brand-white
            lg:grid-cols-[1fr_1.05fr]
          "
        >
          {/* Left Content */}
          <div
            className="
              border-b
              border-brand-border/40
              p-6
              sm:p-10
              lg:border-b-0
              lg:border-r
              lg:p-14
            "
          >
            <h2
              className="
                max-w-[540px]
                text-[40px]
                font-semibold
                leading-[1.15]
                tracking-tight
                text-brand-green-dark
                sm:text-[52px]
                lg:text-[60px]
              "
            >
              We are always ready to help you and answer your questions
            </h2>

            <p
              className="
                mt-7
                max-w-md
                text-[15px]
                leading-relaxed
                text-brand-muted-green
                sm:text-[16px]
              "
            >
              We&apos;re here to support your packaging needs.
              <br />
              Reach out to us and our team will get back to you soon.
            </p>

            {/* Contact Information */}
            <div className="mt-10 space-y-7">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div
                  className="
                    flex
                    size-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-brand-beige
                    text-brand-green
                    sm:size-14
                  "
                >
                  <MapPin size={21} strokeWidth={1.8} />
                </div>

                <div className="pt-1">
                  <h3 className="text-[16px] font-semibold text-brand-green-dark">
                    Our Location
                  </h3>

                  <p className="mt-2 text-[14px] leading-relaxed text-brand-muted-green">
                    Mardas Building, Shop No. 2
                    <br />
                    Naif, Deira, Dubai, UAE
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div
                  className="
                    flex
                    size-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-brand-beige
                    text-brand-green
                    sm:size-14
                  "
                >
                  <Mail size={21} strokeWidth={1.8} />
                </div>

                <div className="pt-1">
                  <h3 className="text-[16px] font-semibold text-brand-green-dark">
                    Email
                  </h3>

                  <a
                    href="mailto:enquiry@example.com"
                    className="
                      mt-2
                      block
                      text-[14px]
                      text-brand-muted-green
                      transition-colors
                      hover:text-brand-green
                    "
                  >
                    enquiry@example.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div
            className="
              bg-brand-beige/40
              p-6
              sm:p-10
              lg:p-14
            "
          >
            <div className="max-w-[520px]">
              <h2 className="text-[30px] font-semibold text-brand-green-dark sm:text-[36px]">
                Get in Touch
              </h2>

              <p className="mt-2 max-w-md text-[14px] leading-relaxed text-brand-muted-green sm:text-[15px]">
                Tell us about your requirements and our team will help you find
                the right packaging solution.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  className="
                    h-12
                    w-full
                    rounded-lg
                    border
                    border-brand-border/60
                    bg-brand-white
                    px-4
                    text-[14px]
                    text-brand-green-dark
                    outline-none
                    transition
                    placeholder:text-brand-muted-green
                    focus:border-brand-green
                    focus:ring-2
                    focus:ring-brand-green/10
                  "
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="
                    h-12
                    w-full
                    rounded-lg
                    border
                    border-brand-border/60
                    bg-brand-white
                    px-4
                    text-[14px]
                    text-brand-green-dark
                    outline-none
                    transition
                    placeholder:text-brand-muted-green
                    focus:border-brand-green
                    focus:ring-2
                    focus:ring-brand-green/10
                  "
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  className="
                    h-12
                    w-full
                    rounded-lg
                    border
                    border-brand-border/60
                    bg-brand-white
                    px-4
                    text-[14px]
                    text-brand-green-dark
                    outline-none
                    transition
                    placeholder:text-brand-muted-green
                    focus:border-brand-green
                    focus:ring-2
                    focus:ring-brand-green/10
                  "
                />

                <textarea
                  name="message"
                  placeholder="Message"
                  rows={5}
                  className="
                    w-full
                    resize-none
                    rounded-lg
                    border
                    border-brand-border/60
                    bg-brand-white
                    px-4
                    py-3
                    text-[14px]
                    text-brand-green-dark
                    outline-none
                    transition
                    placeholder:text-brand-muted-green
                    focus:border-brand-green
                    focus:ring-2
                    focus:ring-brand-green/10
                  "
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                    inline-flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    bg-brand-green
                    px-6
                    text-[14px]
                    font-semibold
                    text-brand-white
                    transition-all
                    duration-300
                    hover:bg-brand-green-dark
                    hover:shadow-lg
                    disabled:cursor-not-allowed
                    disabled:opacity-70
                  "
                >
                  <Send size={16} />

                  {isSubmitting ? "Sending..." : "Send a message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
