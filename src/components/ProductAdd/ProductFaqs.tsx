"use client";

import { Plus, Trash2 } from "lucide-react";
export type Faq = { question: string; answer: string };
interface ProductFaqsProps {
  faqs: Faq[];
  onChange: (faqs: Faq[]) => void;
}
export default function ProductFaqs({ faqs, onChange }: ProductFaqsProps) {
  const update = (index: number, field: keyof Faq, value: string) =>
    onChange(
      faqs.map((faq, faqIndex) =>
        faqIndex === index ? { ...faq, [field]: value } : faq,
      ),
    );
  return (
    <section className="rounded-2xl border border-brand-border/30 bg-brand-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-brand-green">
            Product FAQs
          </h2>
          <p className="mt-1 text-sm text-brand-muted-green">
            Add common product questions and answers.
          </p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-brand-green px-3 py-2 text-sm font-semibold text-brand-green hover:bg-brand-green hover:text-brand-white"
          onClick={() => onChange([...faqs, { question: "", answer: "" }])}
          type="button"
        >
          <Plus className="size-4" />
          Add FAQ
        </button>
      </div>
      <div className="mt-5 space-y-4">
        {faqs.map((faq, index) => (
          <div
            className="rounded-xl border border-brand-border/30 p-4"
            key={index}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-brand-green">
                FAQ {index + 1}
              </p>
              <button
                aria-label="Remove FAQ"
                className="p-1.5 text-red-600"
                onClick={() =>
                  onChange(faqs.filter((_, faqIndex) => faqIndex !== index))
                }
                type="button"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
            <input
              className="mt-3 w-full rounded-lg border border-brand-border/50 px-3 py-2 text-sm outline-none focus:border-brand-green"
              onChange={(event) =>
                update(index, "question", event.target.value)
              }
              placeholder="Question"
              value={faq.question}
            />
            <textarea
              className="mt-3 min-h-20 w-full rounded-lg border border-brand-border/50 px-3 py-2 text-sm outline-none focus:border-brand-green"
              onChange={(event) => update(index, "answer", event.target.value)}
              placeholder="Answer"
              value={faq.answer}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
