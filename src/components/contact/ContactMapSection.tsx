import { MapPin, Navigation } from "lucide-react";

export default function ContactMapSection() {
  return (
    <section className="w-full py-12 sm:py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="
            relative
            h-[380px]
            overflow-hidden
            rounded-[24px]
            border
            border-brand-border/40
            bg-brand-white
            sm:h-[450px]
          "
        >
          {/* Map */}
          <iframe
            title="Our Location"
            src="https://www.google.com/maps?q=Dubai,United Arab Emirates&output=embed"
            className="
              absolute
              inset-0
              h-full
              w-full
              border-0
            "
            loading="lazy"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
