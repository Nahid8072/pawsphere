"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { faqItems } from "@/lib/data";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[40%] -left-[10%] w-[30%] h-[30%] rounded-full bg-teal/5 blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Got Questions? We Have Answers."
          subtitle="Everything you need to know about PawSphere, verified veterinarians, safety guidelines, and launching schedules."
        />

        {/* FAQ Accordion list */}
        <div className="space-y-4 font-body">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <ScrollReveal
                key={idx}
                delay={idx * 0.06}
                className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl overflow-hidden shadow-sm"
              >
                {/* Accordion Trigger Button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-sm text-navy dark:text-foreground hover:bg-teal/5 transition-all"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${idx}`}
                >
                  <span className="font-heading font-extrabold pr-4">{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4.5 w-4.5 text-teal flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4.5 w-4.5 text-teal flex-shrink-0" />
                  )}
                </button>

                {/* Accordion Panel Content */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] border-t border-border/10 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                  id={`faq-panel-${idx}`}
                >
                  <p className="px-6 py-5 text-xs text-navy-light leading-relaxed">
                    {item.answer}
                  </p>
                </div>

              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
