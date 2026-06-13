"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { marketPains } from "@/lib/data";

export default function MarketPainSection() {
  return (
    <section id="why-now" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[40%] -right-[15%] w-[40%] h-[40%] rounded-full bg-teal/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Why PawSphere? Why Now?"
          title="Understanding the Market Landscape"
          subtitle="A data-driven look at the challenges and opportunity windows within the rapidly expanding pet care industry."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketPains.map((pain, index) => (
            <ScrollReveal
              key={index}
              delay={index * 0.15}
              className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl p-6 shadow-sm flex flex-col justify-between card-hover"
            >
              {/* Statistic Big Number */}
              <div className="text-4xl md:text-5xl font-heading font-extrabold text-teal dark:text-teal-light mb-4">
                {pain.stat}
              </div>

              {/* Description explanation */}
              <p className="text-sm text-navy-light font-body leading-relaxed mb-6">
                {pain.description}
              </p>

              {/* Source/Citation */}
              <div className="pt-3 border-t border-border/10 text-[11px] font-bold text-navy dark:text-foreground tracking-wider uppercase opacity-60">
                Source: {pain.source}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
