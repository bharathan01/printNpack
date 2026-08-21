"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { productFaqs } from "@/constants/data/products";

export default function ProductFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenFaq((current) => (current === id ? null : id));
  };

  return (
    <section className="w-full bg-brand-beige py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2
            className="
              text-[32px]
              font-bold
              leading-[1.1]
              text-brand-green-dark
              sm:text-[48px]
            "
          >
            Frequently asked
            <br />
            questions
          </h2>
        </div>

        <div className="space-y-3">
          {productFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;

            return (
              <div
                key={faq.id}
                className="
                  overflow-hidden
                  rounded-xl
                  border
                  border-brand-border/30
                  bg-brand-white
                  transition-all
                  duration-300
                "
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-5
                    px-5
                    py-5
                    text-left
                    sm:px-6
                  "
                >
                  <span
                    className="
                      text-[14px]
                      font-semibold
                      text-brand-green-dark
                      sm:text-[15px]
                    "
                  >
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`
                      shrink-0
                      text-brand-green
                      transition-transform
                      duration-300
                      ${isOpen ? "rotate-180" : ""}
                    `}
                  />
                </button>

                <div
                  className={`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
                  `}
                >
                  <div className="overflow-hidden">
                    <p
                      className="
                        border-t
                        border-brand-border/30
                        px-5
                        py-4
                        text-[13px]
                        leading-[1.7]
                        text-brand-muted-green
                        sm:px-6
                        sm:text-[14px]
                      "
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
