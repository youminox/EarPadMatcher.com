"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/types";

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section id="faq" className="my-12 scroll-mt-24">
      <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
        Frequently Asked Questions
      </h2>
      <div className="mt-5 space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#11141e] transition hover:border-violet-400/35"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="font-display text-sm sm:text-base font-semibold text-white">
                  {item.question}
                </span>
                <span className="shrink-0 text-violet-400 text-lg font-bold">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-slate-300">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
