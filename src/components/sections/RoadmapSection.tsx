"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { roadmapPhases } from "@/lib/data";
import { Check } from "lucide-react";

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="section-padding bg-background relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[40%] -left-[10%] w-[30%] h-[30%] rounded-full bg-teal/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Our Journey Forward"
          title="Growth & Development Roadmap"
          subtitle="Explore the milestones that map PawSphere's expansion from a localized MVP in Bangladesh to a globally unified pet care ecosystem."
        />

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-teal/20 dark:border-teal-light/20 ml-4 md:ml-6 lg:ml-12 space-y-12">
          {roadmapPhases.map((phase, index) => {
            const isCurrent = phase.status === "current";
            const isUpcoming = phase.status === "upcoming";

            return (
              <ScrollReveal
                key={phase.phase}
                delay={index * 0.15}
                direction="left"
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline node dot */}
                <div className={`absolute -left-[11px] top-1.5 w-5 h-5 rounded-full border-4 ${
                  isCurrent
                    ? "bg-coral border-coral animate-pulse-soft"
                    : isUpcoming
                    ? "bg-teal border-teal dark:bg-teal-light dark:border-teal-light"
                    : "bg-surface dark:bg-surface-secondary border-teal/30 dark:border-teal-light/30"
                }`} />

                {/* Card Container */}
                <div className={`p-6 bg-surface dark:bg-surface-secondary border rounded-3xl shadow-sm max-w-3xl ${
                  isCurrent ? "border-coral/40" : "border-border/10"
                }`}>
                  {/* Card Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <span className="text-[10px] font-black text-teal dark:text-teal-light uppercase tracking-wider block mb-1">
                        Phase {phase.phase}
                      </span>
                      <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-lg leading-snug">
                        {phase.title}
                      </h3>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 bg-surface-secondary dark:bg-cream-dark text-[10px] font-bold rounded-full border border-border/5">
                        {phase.period}
                      </span>
                      {isCurrent && (
                        <span className="px-2.5 py-0.5 bg-coral/10 text-coral text-[9px] font-bold rounded-full uppercase tracking-wider">
                          Active
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Roadmap List Items */}
                  <ul className="space-y-2">
                    {phase.items.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-navy-light font-body leading-relaxed">
                        <Check className="h-4 w-4 text-teal dark:text-teal-light flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
