"use client";

import { testimonials } from "@/constants/data/home";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";



export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleTestimonials = [
    ...testimonials.slice(startIndex),
    ...testimonials.slice(0, startIndex),
  ];

  const handlePrevious = () => {
    setStartIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleNext = () => {
    setStartIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <section className="overflow-hidden bg-brand-beige/30 py-16 sm:py-20 lg:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-brand-beige-dark/60
              px-4
              py-2
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.16em]
              text-brand-green-dark
            "
          >
            Testimonials
          </div>

          <h2
            className="
              mt-5
              text-[32px]
              font-semibold
              leading-tight
              text-brand-green-dark
              sm:text-[42px]
              lg:text-[48px]
            "
          >
            What our clients say
          </h2>

          <p
            className="
              mx-auto
              mt-3
              max-w-xl
              text-[14px]
              leading-relaxed
              text-brand-muted-green
              sm:text-[16px]
            "
          >
            Hear from businesses that trust us to deliver quality packaging
            solutions for their products and brands.
          </p>
        </div>

        {/* Testimonials */}
        <div className="relative mt-12">
          <div
            className="
              grid
              gap-4
              sm:grid-cols-2
              xl:grid-cols-4
              lg:gap-5
            "
          >
            {visibleTestimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="
                  flex
                  min-h-[300px]
                  flex-col
                  rounded-[28px]
                  bg-brand-white
                  p-6
                  shadow-sm
                  transition-transform
                  duration-300
                  hover:-translate-y-1
                  sm:min-h-[320px]
                  sm:p-7
                "
              >
                {/* Quote */}
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-brand-beige
                    text-brand-green
                  "
                >
                  <Quote size={17} strokeWidth={2} />
                </div>

                <p
                  className="
                    mt-6
                    text-[15px]
                    font-medium
                    leading-[1.7]
                    text-brand-muted-green
                  "
                >
                  “{testimonial.quote}”
                </p>

                {/* User */}
                <div className="mt-auto flex items-center gap-3 pt-8">
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      overflow-hidden
                      rounded-full
                      bg-brand-green/10
                    "
                  >
                    {/* Replace with Image when images are available */}
                    <span className="text-[14px] font-semibold text-brand-green">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[14px] font-semibold text-brand-green-dark">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-[11px] text-brand-muted-green">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous testimonials"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-brand-border
                text-brand-green-dark
                transition-colors
                hover:bg-brand-green
                hover:text-brand-white
              "
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-brand-border
                text-brand-green-dark
                transition-colors
                hover:bg-brand-green
                hover:text-brand-white
              "
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
