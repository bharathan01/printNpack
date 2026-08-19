"use client";

import { useState } from "react";
import { Minus, Plus, ArrowUpRight } from "lucide-react";
import { faqs } from "@/constants/data/home";


export default function FAQSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(1);

  const toggleFaq = (index: number) => {
    setActiveFaq((current) => (current === index ? null : index));
  };

  return (
    <section className="w-full bg-brand-white px-3 py-12 sm:px-5 sm:py-16 lg:py-20">
      <div
        className="
          mx-auto
          grid
          w-full
          overflow-hidden
          lg:grid-cols-[0.85fr_1.5fr]
        "
      >
        {/* Left Content */}
        <div
          className="
            flex
            flex-col
            justify-between
            border-b
            border-brand-border/30
            p-7
            sm:p-10
            lg:min-h-[500px]
            lg:border-b-0
            lg:border-r
          "
        >
          <div>
            <p className="caption uppercase tracking-[0.18em] text-brand-muted-green">
              FAQ
            </p>

            <h2
              className="
                mt-4
                text-[32px]
                font-medium
                leading-[1.05]
                tracking-[-0.03em]
                text-brand-green-dark
                sm:text-[42px]
              "
            >
              Frequently Asked
              <br />
              Questions
            </h2>
          </div>

          {/* Contact */}
          <div className="mt-12 lg:mt-0">
            <h3 className="text-[15px] font-semibold text-brand-green-dark">
              Still have a question?
            </h3>

            <p className="mt-2 max-w-[230px] caption text-brand-muted-green">
              Don't worry, we're here to help. Contact us and our team will get
              back to you.
            </p>

            <button
              type="button"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-brand-green
                px-5
                py-3
                text-[13px]
                font-semibold
                text-brand-white
                transition-all
                duration-300
                hover:bg-brand-green-dark
                hover:gap-3
              "
            >
              Contact Us
              <span
                className="
                  flex
                  h-5
                  w-5
                  items-center
                  justify-center
                  rounded-full
                  bg-brand-white
                  text-brand-green
                "
              >
                <ArrowUpRight size={12} />
              </span>
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-5 lg:p-6">
          {faqs.map((faq, index) => {
            const isActive = activeFaq === index;

            return (
              <div
                key={faq.id}
                className="
                  border-b
                  border-brand-border/40
                  last:border-b-0
                "
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="
                    flex
                    w-full
                    items-start
                    gap-4
                    px-3
                    py-5
                    text-left
                    transition-colors
                    duration-300
                    hover:bg-brand-white/30
                    sm:px-4
                  "
                >
                  {/* Number */}
                  <span
                    className="
                      pt-0.5
                      text-[11px]
                      font-medium
                      text-brand-muted-green
                    "
                  >
                    {faq.id}
                  </span>

                  {/* Question & Answer */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className="
                        text-[14px]
                        font-semibold
                        text-brand-green-dark
                        sm:text-xl
                      "
                    >
                      {faq.question}
                    </h3>

                    <div
                      className={`
                        grid
                        transition-all
                        duration-300
                        ease-in-out

                        ${
                          isActive
                            ? "mt-3 grid-rows-[1fr] opacity-100"
                            : "mt-0 grid-rows-[0fr] opacity-0"
                        }
                      `}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="
                            max-w-[600px]
                            text-[12px]
                            leading-relaxed
                            text-brand-muted-green
                            sm:text-lg
                          "
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Icon */}
                  <span
                    className="
                      flex
                      h-7
                      w-7
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      text-brand-green-dark
                    "
                  >
                    {isActive ? <Minus size={17} /> : <Plus size={17} />}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
