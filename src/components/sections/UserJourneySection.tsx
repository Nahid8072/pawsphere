"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { journeySteps } from "@/lib/data";
import { ChevronRight } from "lucide-react";

export default function UserJourneySection() {
  return (
    <section id="user-journey" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[40%] -left-[10%] w-[30%] h-[30%] rounded-full bg-teal/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="How It Works"
          title="Your Pet's Connected Journey"
          subtitle="Discover how easy it is to manage your pet's life and health in the PawSphere ecosystem from start to finish."
        />

        {/* Journey Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {journeySteps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === journeySteps.length - 1;
            
            return (
              <ScrollReveal
                key={step.step}
                delay={index * 0.1}
                className="flex flex-col items-center text-center p-6 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl shadow-sm relative group"
              >
                {/* Step Circle Indicator */}
                <div className="absolute -top-4 left-6 px-3 py-1 bg-coral text-white font-heading font-black text-xs rounded-full shadow-sm">
                  Step {step.step}
                </div>

                {/* Icon Circle Container */}
                <div className="p-4 bg-teal/10 dark:bg-teal/20 text-teal dark:text-teal-light rounded-full mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Step Title */}
                <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-base mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-navy-light font-body leading-relaxed">
                  {step.description}
                </p>

                {/* Visual Arrow connector for Large screens */}
                {!isLast && (
                  <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-border-color z-20 pointer-events-none">
                    <ChevronRight className="h-6 w-6 text-teal/40" />
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
