"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { problems } from "@/lib/data";

export default function ProblemSection() {
  return (
    <section id="problem" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[30%] -left-[10%] w-[35%] h-[35%] rounded-full bg-coral/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="The Fragmented Reality"
          title="Pet Care Is Still Too Fragmented"
          subtitle="Pet owners worldwide face scattered services, unverified advice, and high care costs. In Bangladesh, these challenges are amplified by unstructured ecosystems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {problems.map((prob, index) => {
            const Icon = prob.icon;
            return (
              <ScrollReveal
                key={index}
                delay={index * 0.1}
                className="flex flex-col h-full bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl p-6 shadow-sm card-hover relative group overflow-hidden"
              >
                {/* Visual hover accent */}
                <div className="absolute top-0 left-0 w-2.5 h-full bg-teal opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon Container */}
                <div className="p-3 bg-teal/10 dark:bg-teal/20 text-teal dark:text-teal-light rounded-xl w-fit mb-5">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Heading */}
                <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-lg mb-3">
                  {prob.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-navy-light font-body leading-relaxed flex-grow">
                  {prob.description}
                </p>

                {/* Emotional Impact Footer */}
                <div className="mt-5 pt-4 border-t border-border/10">
                  <span className="text-[10px] font-bold text-coral uppercase tracking-wider block mb-1">
                    Impact
                  </span>
                  <p className="text-xs font-semibold text-navy dark:text-foreground leading-snug">
                    {prob.impact}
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
