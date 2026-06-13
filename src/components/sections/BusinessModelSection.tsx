"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { revenueStreams } from "@/lib/data";

export default function BusinessModelSection() {
  return (
    <section id="business-model" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[30%] -right-[10%] w-[35%] h-[35%] rounded-full bg-teal/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Investor & Partner Outlook"
          title="Monetization & Sustainable Growth"
          subtitle="An outline of the ethical revenue streams that power the PawSphere ecosystem, enabling long-term scaling and premium platform quality."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {revenueStreams.map((stream, idx) => {
            const Icon = stream.icon;
            return (
              <ScrollReveal
                key={idx}
                delay={idx * 0.1}
                className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center h-full card-hover"
              >
                {/* Icon Container */}
                <div className="p-3 bg-teal/10 dark:bg-teal/20 text-teal dark:text-teal-light rounded-xl mb-5">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-sm mb-3">
                  {stream.title}
                </h3>

                {/* Description */}
                <p className="text-[11px] text-navy-light font-body leading-relaxed">
                  {stream.description}
                </p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
