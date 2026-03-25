"use client";

import { useState } from "react";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-dark border border-gray-700/50 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className="font-heading text-base font-bold text-white pr-4">{question}</span>
        <svg
          className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-6 pb-6">
          <p className="font-body text-sm text-gray-300 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

interface FAQ {
  category: string;
  questions: { q: string; a: string }[];
}

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="space-y-16">
      {faqs.map((section) => (
        <div key={section.category}>
          <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-6">
            {section.category}
          </h2>
          <div className="space-y-3">
            {section.questions.map((faq) => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
